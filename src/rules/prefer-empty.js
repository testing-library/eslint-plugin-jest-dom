/**
 * @fileoverview Prefer toBeEmpty over checking innerHTML
 * @author Ben Monro
 */
import { getEndWithParens, getMatcherArguments } from "../assignment-ast";
import { getSourceCode } from "../context";

export const meta = {
  docs: {
    description: "Prefer toBeEmpty over checking innerHTML",
    category: "Best Practices",
    recommended: true,
    url: "prefer-empty",
  },
  fixable: "code", // or "code" or "whitespace"
};

export const create = (context) => {
  function isNonEmptyStringOrTemplateLiteral(node) {
    return !['""', "''", "``", "null"].includes(
      getSourceCode(context).getText(node),
    );
  }

  return {
    [`BinaryExpression[left.property.name='innerHTML'][right.value=''][parent.callee.name='expect'][parent.parent.property.name=/toBe$|to(Strict)?Equal/]`](
      node,
    ) {
      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        // without knowing the expected value we don't know if `.not` is needed
        fix:
          typeof getMatcherArguments(node.parent.parent)[0]?.value ===
            "boolean" &&
          ((fixer) => [
            fixer.removeRange([
              getEndWithParens(context, node.left.object),
              node.range[1],
            ]),
            fixer.replaceText(
              node.parent.parent.property,
              node.parent.parent.parent.arguments[0].value ===
                node.operator.startsWith("=") // binary expression XNOR matcher boolean
                ? "toBeEmptyDOMElement"
                : "not.toBeEmptyDOMElement",
            ),
            fixer.remove(node.parent.parent.parent.arguments[0]),
          ]),
      });
    },
    [`BinaryExpression[left.property.name='firstChild'][right.value=null][parent.callee.name='expect'][parent.parent.property.name=/toBe$|to(Strict)?Equal/]`](
      node,
    ) {
      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        // without knowing the expected value we don't know if `.not` is needed
        fix:
          typeof getMatcherArguments(node.parent.parent)[0]?.value ===
            "boolean" &&
          ((fixer) => [
            fixer.removeRange([
              getEndWithParens(context, node.left.object),
              node.range[1],
            ]),
            fixer.replaceText(
              node.parent.parent.property,
              node.parent.parent.parent.arguments[0].value ===
                node.operator.startsWith("=") // binary expression XNOR matcher boolean
                ? "toBeEmptyDOMElement"
                : "not.toBeEmptyDOMElement",
            ),
            fixer.remove(node.parent.parent.parent.arguments[0]),
          ]),
      });
    },
    [`MemberExpression[property.name = 'innerHTML'][parent.callee.name = 'expect'][parent.parent.property.name = /toBe$|to(Strict)?Equal$/]`](
      node,
    ) {
      const [args] = getMatcherArguments(node.parent.parent);

      if (!args || isNonEmptyStringOrTemplateLiteral(args)) {
        return;
      }

      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        fix: (fixer) => [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
          fixer.replaceText(node.parent.parent.property, "toBeEmptyDOMElement"),
          fixer.remove(node.parent.parent.parent.arguments[0]),
        ],
      });
    },

    [`MemberExpression[property.name='innerHTML'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toBe$|to(Strict)?Equal$/][parent.parent.object.callee.name='expect']`](
      node,
    ) {
      const [args] = getMatcherArguments(node.parent.parent.parent);

      if (!args || isNonEmptyStringOrTemplateLiteral(args)) {
        return;
      }

      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        fix: (fixer) => [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
          fixer.replaceText(
            node.parent.parent.parent.property,
            "toBeEmptyDOMElement",
          ),
          fixer.remove(node.parent.parent.parent.parent.arguments[0]),
        ],
      });
    },
    [`MemberExpression[property.name = 'firstChild'][parent.callee.name = 'expect'][parent.parent.property.name = /toBeNull$/]`](
      node,
    ) {
      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        fix: (fixer) => [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
          fixer.replaceText(node.parent.parent.property, "toBeEmptyDOMElement"),
        ],
      });
    },
    [`MemberExpression[property.name='firstChild'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toBe$|to(Strict)?Equal$/][parent.parent.object.callee.name='expect']`](
      node,
    ) {
      if (getMatcherArguments(node.parent.parent.parent)[0]?.value !== null) {
        return;
      }

      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        fix: (fixer) => [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
          fixer.replaceText(
            node.parent.parent.parent.property,
            "toBeEmptyDOMElement",
          ),
          fixer.remove(node.parent.parent.parent.parent.arguments[0]),
        ],
      });
    },
    [`MemberExpression[property.name='firstChild'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toBeNull$/][parent.parent.object.callee.name='expect']`](
      node,
    ) {
      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        fix: (fixer) => [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
          fixer.replaceText(
            node.parent.parent.parent.property,
            "toBeEmptyDOMElement",
          ),
        ],
      });
    },
    [`MemberExpression[property.name = 'firstChild'][parent.callee.name = 'expect'][parent.parent.property.name = /toBe$|to(Strict)?Equal/]`](
      node,
    ) {
      if (getMatcherArguments(node.parent.parent)[0]?.value !== null) {
        return;
      }

      context.report({
        node,
        message: "Use toBeEmptyDOMElement instead of checking inner html.",
        fix: (fixer) => [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
          fixer.replaceText(node.parent.parent.property, "toBeEmptyDOMElement"),
          fixer.remove(node.parent.parent.parent.arguments[0]),
        ],
      });
    },
  };
};
