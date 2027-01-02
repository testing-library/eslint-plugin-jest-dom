/**
 * @fileoverview prefer toHaveStyle over checking element style
 * @author Ben Monro
 */
import { getMatcherArguments } from "../assignment-ast";
import { getSourceCode } from "../context";
import { isAsymmetricMatcher } from "../asymmetric-matcher";
import {
  getArgumentText,
  removeAccessorFixer,
  replaceArgumentsFixer,
} from "../fixers";

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------
const camelCase = (str) => str.replace(/-([a-z])/g, (c) => c[1].toUpperCase());
const isPropertyName = (value) =>
  typeof value === "string" && /^(--|-?[a-z])[\w-]*$/i.test(value);
// `el.style.foo` is an empty string when the style is not set on the element.
// toHaveStyle can't check that, as it uses the computed style.
const isEmptyString = (node) =>
  node.type === "TemplateLiteral"
    ? node.expressions.length === 0 && node.quasis[0].value.cooked === ""
    : node.value === "";
// these describe the whole style declaration, rather than being a style
const isDeclarationProperty = (name) => name === "cssText" || name === "length";
export const meta = {
  docs: {
    category: "Best Practices",
    url: "prefer-to-have-style",
    description: "prefer toHaveStyle over checking element style",
    recommended: true,
  },
  fixable: "code",
};

export const create = (context) => {
  /** The object key for the given style name, or `null` if it can't be used as one */
  function getReplacementObjectProperty(styleName) {
    if (styleName.type === "SpreadElement") {
      return null;
    }

    if (styleName.type !== "Literal") {
      return `[${getArgumentText(context, styleName)}]`;
    }

    // this could be something else, like a whole declaration such as "color: red"
    if (!isPropertyName(styleName.value)) {
      return null;
    }

    const key = camelCase(styleName.value);

    // custom properties and vendor prefixes keep their leading dash, so they
    // have to be quoted, as does anything else camelCase() leaves a dash in
    return styleName.value.startsWith("-") || key.includes("-")
      ? JSON.stringify(styleName.value)
      : key;
  }

  /** The text to put after the `:` in a template literal of a style declaration */
  function getTemplateStyleValue(styleValue) {
    if (styleValue.type === "TemplateLiteral") {
      return getSourceCode(context).getText(styleValue).slice(1, -1);
    }

    if (styleValue.type === "Identifier") {
      return `\${${styleValue.name}}`;
    }

    return String(styleValue.value).replace(/[`\\]|\$\{/g, "\\$&");
  }

  /** The argument for `toHaveStyle`, or `null` if the style name can't be used */
  function getReplacementStyleParam(styleName, styleValue) {
    if (styleName.type === "TemplateLiteral") {
      return `${getSourceCode(context).getText(styleName).slice(0, -1)}: ${getTemplateStyleValue(styleValue)}\``;
    }

    if (styleName.type !== "Literal") {
      return null;
    }

    return getObjectParam(
      styleName,
      getSourceCode(context).getText(styleValue),
    );
  }

  function getObjectParam(styleName, valueText) {
    const key = getReplacementObjectProperty(styleName);

    return key && `{${key}: ${valueText}}`;
  }

  return {
    //expect(el.style.foo).toBe("bar");
    [`MemberExpression[property.name=style][parent.computed=false][parent.parent.parent.property.name=/toBe$|to(Strict)?Equal$/][parent.parent.parent.parent.arguments.0.type=/((Template)?Literal)|Identifier/][parent.parent.callee.name=expect]`](
      node,
    ) {
      const styleName = node.parent.property;
      const [styleValue] = node.parent.parent.parent.parent.arguments;
      const matcher = node.parent.parent.parent.property;
      if (isEmptyString(styleValue) || isDeclarationProperty(styleName.name)) {
        return;
      }

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          return [
            removeAccessorFixer(context, node.object, node.parent),
            fixer.replaceText(matcher, "toHaveStyle"),
            fixer.replaceText(
              styleValue,
              `{${styleName.name}:${getSourceCode(context).getText(
                styleValue,
              )}}`,
            ),
          ];
        },
      });
    },
    //expect(el.style.foo).not.toBe("bar");
    [`MemberExpression[property.name=style][parent.computed=false][parent.parent.parent.property.name=not][parent.parent.parent.parent.property.name=/toBe$|to(Strict)?Equal$/][parent.parent.parent.parent.parent.arguments.0.type=/(((Template)?Literal)|Identifier)$/][parent.parent.callee.name=expect]`](
      node,
    ) {
      const styleName = node.parent.property;
      const styleValue = node.parent.parent.parent.parent.parent.arguments[0];
      const matcher = node.parent.parent.parent.parent.property;
      if (isEmptyString(styleValue) || isDeclarationProperty(styleName.name)) {
        return;
      }

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          return [
            removeAccessorFixer(context, node.object, node.parent),
            fixer.replaceText(matcher, "toHaveStyle"),
            fixer.replaceText(
              styleValue,
              `{${styleName.name}:${getSourceCode(context).getText(
                styleValue,
              )}}`,
            ),
          ];
        },
      });
    },
    // expect(el.style).toContain("foo-bar")
    [`MemberExpression[property.name=style][parent.parent.property.name=toContain][parent.parent.parent.arguments.0.type=/(((Template)?Literal)|Identifier)$/][parent.callee.name=expect]`](
      node,
    ) {
      const [styleName] = node.parent.parent.parent.arguments;
      const matcher = node.parent.parent.property;

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          const replacement =
            styleName.type === "Literal"
              ? getObjectParam(styleName, "expect.anything()")
              : getSourceCode(context).getText(styleName);

          return (
            replacement && [
              removeAccessorFixer(context, node.object, node),
              fixer.replaceText(matcher, "toHaveStyle"),
              fixer.replaceText(styleName, replacement),
            ]
          );
        },
      });
    },
    // expect(el.style).not.toContain("foo-bar")
    [`MemberExpression[property.name=style][parent.parent.property.name=not][parent.parent.parent.property.name=toContain][parent.parent.parent.parent.arguments.0.type=/(((Template)?Literal)|Identifier)$/]`](
      node,
    ) {
      const [styleName] = node.parent.parent.parent.parent.arguments;
      const matcher = node.parent.parent.parent.property;

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          const replacement =
            styleName.type === "Literal"
              ? getObjectParam(styleName, "expect.anything()")
              : getSourceCode(context).getText(styleName);

          return (
            replacement && [
              removeAccessorFixer(context, node.object, node),
              fixer.replaceText(matcher, "toHaveStyle"),
              fixer.replaceText(styleName, replacement),
            ]
          );
        },
      });
    },

    //expect(el).toHaveAttribute("style", "foo: bar");
    [`CallExpression[callee.property.name=toHaveAttribute][arguments.0.value=style][arguments.1][callee.object.callee.name=expect]`](
      node,
    ) {
      if (isEmptyString(node.arguments[1])) {
        return;
      }

      context.report({
        node: node.arguments[0],
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          // toHaveStyle doesn't accept a matcher like `expect.stringContaining()`
          if (isAsymmetricMatcher(node.arguments[1])) {
            return null;
          }
          return [
            fixer.replaceText(node.callee.property, "toHaveStyle"),
            replaceArgumentsFixer(
              context,
              node,
              node.arguments
                .slice(1)
                .map((arg) => getArgumentText(context, arg)),
            ),
          ];
        },
      });
    },

    //expect(el.style["foo-bar"]).toBe("baz")
    [`MemberExpression[property.name=style][parent.computed=true][parent.parent.parent.property.name=/toBe$|to(Strict)?Equal$/][parent.parent.parent.parent.arguments.0.type=/((Template)?Literal|Identifier)/][parent.parent.callee.name=expect]`](
      node,
    ) {
      const styleName = node.parent.property;
      const [styleValue] = node.parent.parent.parent.parent.arguments;
      const matcher = node.parent.parent.parent.property;
      if (isEmptyString(styleValue) || isDeclarationProperty(styleName.value)) {
        return;
      }

      let fix = null;

      if (
        typeof styleValue.value !== "number" &&
        !(styleValue.value instanceof RegExp)
      ) {
        // `el.style[0]` is the name of a style, rather than its value
        const replacement =
          typeof styleName.value === "number"
            ? getObjectParam(styleValue, "expect.anything()")
            : getReplacementStyleParam(styleName, styleValue);

        fix = (fixer) =>
          replacement && [
            removeAccessorFixer(context, node.object, node.parent),
            fixer.replaceText(matcher, "toHaveStyle"),
            fixer.replaceText(styleValue, replacement),
          ];
      }

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix,
      });
    },
    //expect(el.style["foo-bar"]).not.toBe("baz")
    [`MemberExpression[property.name=style][parent.computed=true][parent.parent.parent.property.name=not][parent.parent.parent.parent.parent.callee.property.name=/toBe$|to(Strict)?Equal$/][parent.parent.parent.parent.parent.arguments.0.type=/(Template)?Literal/][parent.parent.callee.name=expect]`](
      node,
    ) {
      const styleName = node.parent.property;
      const [styleValue] = node.parent.parent.parent.parent.parent.arguments;
      const matcher = node.parent.parent.parent.parent.property;
      if (isEmptyString(styleValue) || isDeclarationProperty(styleName.value)) {
        return;
      }

      // a numeric name isn't a property name, so this has no replacement for those
      const replacement = getReplacementStyleParam(styleName, styleValue);

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix: (fixer) =>
          replacement && [
            removeAccessorFixer(context, node.object, node.parent),
            fixer.replaceText(matcher, "toHaveStyle"),
            fixer.replaceText(styleValue, replacement),
          ],
      });
    },
    //expect(foo.style).toHaveProperty("foo", "bar")
    [`MemberExpression[property.name=style][parent.parent.property.name=toHaveProperty][parent.callee.name=expect]`](
      node,
    ) {
      const [styleName, styleValue] = getMatcherArguments(node.parent.parent);
      const matcher = node.parent.parent.property;
      if (
        !styleName ||
        isDeclarationProperty(styleName.value) ||
        (styleValue && isEmptyString(styleValue))
      ) {
        return;
      }

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          if (
            !styleValue ||
            !["Literal", "TemplateLiteral"].includes(styleValue.type)
          ) {
            return null;
          }

          const replacement = getObjectParam(
            styleName,
            getSourceCode(context).getText(styleValue),
          );

          return (
            replacement && [
              removeAccessorFixer(context, node.object, node),
              fixer.replaceText(matcher, "toHaveStyle"),
              replaceArgumentsFixer(context, matcher.parent.parent, [
                replacement,
              ]),
            ]
          );
        },
      });
    },

    //expect(foo.style).not.toHaveProperty("foo", "bar")
    [`MemberExpression[property.name=style][parent.parent.property.name=not][parent.parent.parent.property.name=toHaveProperty][parent.callee.name=expect]`](
      node,
    ) {
      const [styleName, styleValue] = getMatcherArguments(
        node.parent.parent.parent,
      );
      const matcher = node.parent.parent.parent.property;
      if (
        !styleName ||
        isDeclarationProperty(styleName.value) ||
        (styleValue && isEmptyString(styleValue))
      ) {
        return;
      }

      context.report({
        node: node.property,
        message: "Use toHaveStyle instead of asserting on element style",
        fix(fixer) {
          if (
            !styleValue ||
            !["Literal", "TemplateLiteral"].includes(styleValue.type)
          ) {
            return null;
          }

          const replacement = getObjectParam(
            styleName,
            getSourceCode(context).getText(styleValue),
          );

          return (
            replacement && [
              removeAccessorFixer(context, node.object, node),
              fixer.replaceText(matcher, "toHaveStyle"),
              replaceArgumentsFixer(context, matcher.parent.parent, [
                replacement,
              ]),
            ]
          );
        },
      });
    },
  };
};
