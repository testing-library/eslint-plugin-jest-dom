/**
 * @fileoverview prefer toHaveAttribute over checking  getAttribute/hasAttribute
 * @author Ben Monro
 */

import { getQueryNodeFrom } from "../assignment-ast";
import { isAsymmetricMatcher } from "../asymmetric-matcher";
import {
  getArgumentText,
  removeAccessorFixer,
  replaceArgumentsFixer,
} from "../fixers";

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

export const meta = {
  docs: {
    category: "Best Practices",
    description: "prefer toHaveValue over checking element.value",
    url: "prefer-to-have-value",
    recommended: true,
  },
  fixable: "code",
  messages: {
    "use-to-have-value": `Prefer .toHaveValue() over other attribute checks`,
  },
};
const messageId = "use-to-have-value";

// roles that can have `aria-valuenow`, but that `toHaveValue` has no support for
const rolesWithoutValue = ["scrollbar", "separator"];

export const create = (context) => {
  // toHaveValue doesn't accept a matcher like `expect.stringContaining()`
  const hasUnsupportedMatcher = (node) =>
    node.arguments.some(isAsymmetricMatcher);

  function isValidQueryNode(nodeWithValueProp) {
    const { query, queryArg, isDTLQuery } = getQueryNodeFrom(
      context,
      nodeWithValueProp,
    );
    return (
      !!query &&
      isDTLQuery &&
      !!query.match(/^(get|find|query)(All)?ByRole$/) &&
      ["textbox", "dropdown"].includes(queryArg)
    );
  }
  return {
    // expect(element.value).toBe('foo') / toEqual / toStrictEqual
    // expect(<query>.value).toBe('foo') / toEqual / toStrictEqual
    // expect((await <query>).value).toBe('foo') / toEqual / toStrictEqual
    [`CallExpression[callee.property.name=/to(Be|(Strict)?Equal)$/][callee.object.arguments.0.property.name=value][callee.object.callee.name=expect]`](
      node,
    ) {
      const valueNode = node.callee.object.arguments[0];
      const matcher = node.callee.property;
      const queryNode = node.callee.object.arguments[0].object;

      if (isValidQueryNode(queryNode)) {
        context.report({
          messageId,
          node,
          fix(fixer) {
            if (hasUnsupportedMatcher(node)) {
              return null;
            }
            return [
              removeAccessorFixer(context, queryNode, valueNode),
              fixer.replaceText(matcher, "toHaveValue"),
            ];
          },
        });
      }
    },

    // expect(element['aria-valuenow']).toBe('foo') / toEqual / toStrictEqual
    // expect(<query>['aria-valuenow']).toBe('foo') / toEqual / toStrictEqual
    // expect((await <query>)['aria-valuenow']).toBe('foo') / toEqual / toStrictEqual
    [`CallExpression[callee.property.name=/to(Be|(Strict)?Equal)$/][callee.object.arguments.0.property.value='aria-valuenow'][callee.object.callee.name=expect]`](
      node,
    ) {
      const valueNode = node.callee.object.arguments[0];
      const matcher = node.callee.property;
      const queryNode = node.callee.object.arguments[0].object;

      if (isValidQueryNode(queryNode)) {
        context.report({
          messageId,
          node,
          fix(fixer) {
            if (hasUnsupportedMatcher(node)) {
              return null;
            }
            return [
              removeAccessorFixer(context, queryNode, valueNode),
              fixer.replaceText(matcher, "toHaveValue"),
            ];
          },
        });
      }
    },

    // expect(element.value).not.toBe('foo') / toEqual / toStrictEqual
    // expect(<query>.value).not.toBe('foo') / toEqual / toStrictEqual
    // expect((await <query>).value).not.toBe('foo') / toEqual / toStrictEqual
    [`CallExpression[callee.property.name=/to(Be|(Strict)?Equal)$/][callee.object.object.callee.name=expect][callee.object.property.name=not][callee.object.object.arguments.0.property.name=value]`](
      node,
    ) {
      const queryNode = node.callee.object.object.arguments[0].object;
      const valueNode = node.callee.object.object.arguments[0];
      const matcher = node.callee.property;

      if (isValidQueryNode(queryNode)) {
        context.report({
          messageId,
          node,
          fix(fixer) {
            if (hasUnsupportedMatcher(node)) {
              return null;
            }
            return [
              removeAccessorFixer(context, queryNode, valueNode),
              fixer.replaceText(matcher, "toHaveValue"),
            ];
          },
        });
      }
    },

    // expect(element['aria-valuenow']).not.toBe('foo') / toEqual / toStrictEqual
    // expect(<query>['aria-valuenow']).not.toBe('foo') / toEqual / toStrictEqual
    // expect((await <query>)['aria-valuenow']).not.toBe('foo') / toEqual / toStrictEqual
    [`CallExpression[callee.property.name=/to(Be|(Strict)?Equal)$/][callee.object.object.callee.name=expect][callee.object.property.name=not][callee.object.object.arguments.0.property.value='aria-valuenow']`](
      node,
    ) {
      const queryNode = node.callee.object.object.arguments[0].object;
      const valueNode = node.callee.object.object.arguments[0];
      const matcher = node.callee.property;

      if (isValidQueryNode(queryNode)) {
        context.report({
          messageId,
          node,
          fix(fixer) {
            if (hasUnsupportedMatcher(node)) {
              return null;
            }
            return [
              removeAccessorFixer(context, queryNode, valueNode),
              fixer.replaceText(matcher, "toHaveValue"),
            ];
          },
        });
      }
    },

    //expect(element).toHaveAttribute('value', 'foo')  / Property
    //expect(element).toHaveAttribute('aria-valuenow', 'foo')  / Property
    [`CallExpression[callee.property.name=/^toHave(Attribute|Property)$/][arguments.0.value=/^(value|aria-valuenow)$/][arguments.1][callee.object.callee.name=expect], CallExpression[callee.property.name=/^toHave(Attribute|Property)$/][arguments.0.value=/^(value|aria-valuenow)$/][arguments.1][callee.object.object.callee.name=expect][callee.object.property.name=not]`](
      node,
    ) {
      const matcher = node.callee.property;

      if (node.arguments[0].value === "aria-valuenow") {
        const expectCall = node.callee.object.object ?? node.callee.object;
        const [element] = expectCall.arguments;
        const { query, queryArg } = element
          ? getQueryNodeFrom(context, element)
          : {};

        if (/ByRole$/.test(query) && rolesWithoutValue.includes(queryArg)) {
          return;
        }
      }

      context.report({
        messageId,
        node,

        fix(fixer) {
          if (hasUnsupportedMatcher(node)) {
            return null;
          }
          // this property will be compared as a string or a number depending on the
          // element's type, which we cannot determine so just skip autofixing entirely
          if (node.arguments[0].value === "aria-valuenow") {
            return null;
          }

          return [
            fixer.replaceText(matcher, "toHaveValue"),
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
  };
};
