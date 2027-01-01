/**
 * @fileoverview prefer toHaveAttribute over checking  getAttribute/hasAttribute
 * @author Ben Monro
 */
import { getArgumentText, removeAccessorFixer } from "../fixers";

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

export const meta = {
  docs: {
    category: "Best Practices",
    description:
      "prefer toHaveAttribute over checking  getAttribute/hasAttribute ",
    url: "prefer-to-have-attribute",
    recommended: true,
  },
  fixable: "code",
};

function isIncomplete(node, requiresMatcherArgument) {
  const matcher = node.parent.parent;
  const matcherCall = matcher.parent;

  return (
    matcherCall.type !== "CallExpression" ||
    matcherCall.callee !== matcher ||
    (requiresMatcherArgument && matcherCall.arguments.length === 0) ||
    node.arguments.length === 0
  );
}

export const create = (context) => ({
  [`CallExpression[callee.property.name='getAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toBeNull/]`](
    node,
  ) {
    if (isIncomplete(node, false)) {
      return;
    }

    context.report({
      node: node.parent,
      message: `Use toHaveAttribute instead of asserting on getAttribute`,
      fix: (fixer) => [
        removeAccessorFixer(context, node.callee.object, node),
        fixer.replaceTextRange(
          [
            node.parent.parent.property.range[0],
            node.parent.parent.parent.range[1],
          ],
          `not.toHaveAttribute(${getArgumentText(context, node.arguments[0])})`,
        ),
      ],
    });
  },
  [`CallExpression[callee.property.name='getAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toContain$|toMatch$/]`](
    node,
  ) {
    if (isIncomplete(node, true)) {
      return;
    }

    context.report({
      node: node.parent,
      message: `Use toHaveAttribute instead of asserting on getAttribute`,
      fix: (fixer) => [
        removeAccessorFixer(context, node.callee.object, node),
        fixer.replaceText(node.parent.parent.property, "toHaveAttribute"),
        fixer.replaceText(
          node.parent.parent.parent.arguments[0],
          `${getArgumentText(context, node.arguments[0])}, expect.string${node.parent.parent.property.name.slice(
            2,
          )}ing(${getArgumentText(context, node.parent.parent.parent.arguments[0])})`,
        ),
      ],
    });
  },
  [`CallExpression[callee.property.name='getAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toBe$|to(Strict)?Equal$/]`](
    node,
  ) {
    if (isIncomplete(node, true)) {
      return;
    }

    const isNull = node.parent.parent.parent.arguments[0].value === null;

    context.report({
      node: node.parent,
      message: `Use toHaveAttribute instead of asserting on getAttribute`,
      fix: (fixer) => {
        const lastFixer = isNull
          ? fixer.replaceText(
              node.parent.parent.parent.arguments[0],
              getArgumentText(context, node.arguments[0]),
            )
          : fixer.insertTextBefore(
              node.parent.parent.parent.arguments[0],
              `${getArgumentText(context, node.arguments[0])}, `,
            );

        return [
          removeAccessorFixer(context, node.callee.object, node),
          fixer.replaceText(
            node.parent.parent.property,
            `${isNull ? "not." : ""}toHaveAttribute`,
          ),
          lastFixer,
        ];
      },
    });
  },
  [`CallExpression[callee.property.name='hasAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toBeNull|toBeUndefined|toBeDefined/]`](
    node,
  ) {
    context.report({
      node: node.parent.parent.property,
      message: "Invalid matcher for hasAttribute",
    });
  },
  [`CallExpression[callee.property.name='getAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toBeUndefined|toBeDefined/]`](
    node,
  ) {
    context.report({
      node: node.parent.parent.property,
      message: "Invalid matcher for getAttribute",
    });
  },
  [`CallExpression[callee.property.name='hasAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toBe$|to(Strict)?Equal/]`](
    node,
  ) {
    if (isIncomplete(node, true)) {
      return;
    }

    if (typeof node.parent.parent.parent.arguments[0].value === "boolean") {
      context.report({
        node: node.parent,
        message: `Use toHaveAttribute instead of asserting on hasAttribute`,
        fix: (fixer) => [
          removeAccessorFixer(context, node.callee.object, node),
          fixer.replaceText(
            node.parent.parent.property,
            `${
              node.parent.parent.parent.arguments[0].value === false
                ? "not."
                : ""
            }toHaveAttribute`,
          ),
          fixer.replaceText(
            node.parent.parent.parent.arguments[0],
            getArgumentText(context, node.arguments[0]),
          ),
        ],
      });
    } else {
      context.report({
        node: node.parent.parent.property,
        message: "Invalid matcher for hasAttribute",
      });
    }
  },
  [`CallExpression[callee.property.name='hasAttribute'][parent.callee.name='expect'][parent.parent.property.name=/toBeTruthy|toBeFalsy/]`](
    node,
  ) {
    if (isIncomplete(node, false)) {
      return;
    }

    context.report({
      node: node.parent,
      message: `Use toHaveAttribute instead of asserting on hasAttribute`,
      fix: (fixer) => [
        removeAccessorFixer(context, node.callee.object, node),
        fixer.replaceTextRange(
          [
            node.parent.parent.property.range[0],
            node.parent.parent.parent.range[1],
          ],
          `${
            node.parent.parent.property.name === "toBeFalsy" ? "not." : ""
          }toHaveAttribute(${getArgumentText(context, node.arguments[0])})`,
        ),
      ],
    });
  },
});
