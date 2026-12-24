/**
 * @fileoverview prefer toHaveAttribute over checking  getAttribute/hasAttribute
 * @author Ben Monro
 */
import { getSourceCode } from "../context";
import { isAsymmetricMatcher } from "../asymmetric-matcher";

export const meta = {
  docs: {
    category: "Best Practices",
    url: "prefer-to-have-text-content",
    description: "Prefer toHaveTextContent over checking element.textContent",
    recommended: true,
  },
  fixable: "code",
};

export const create = (context) => ({
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name=/toContain$|toMatch$/]`](
    node,
  ) {
    const expectedArg = node.parent.parent.parent.arguments[0];

    const expectedArgSource = getSourceCode(context).getText(expectedArg);
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => {
        return [
          fixer.removeRange([node.object.range[1], node.property.range[1]]),
          fixer.replaceTextRange(
            node.parent.parent.property.range,
            "toHaveTextContent",
          ),
          fixer.replaceTextRange(
            expectedArg.range,
            expectedArg.type === "Literal"
              ? expectedArg.regex
                ? expectedArgSource
                : new RegExp(
                    expectedArg.value
                      .toString()
                      .replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&"),
                  ).toString()
              : `new RegExp(${expectedArgSource})`,
          ),
        ];
      },
    });
  },
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name=/toBe$|to(Strict)?Equal/]`](
    node,
  ) {
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => {
        // toHaveTextContent doesn't accept a matcher like `expect.stringContaining()`
        if (node.parent.parent.parent.arguments.some(isAsymmetricMatcher)) {
          return null;
        }
        return [
          fixer.removeRange([node.object.range[1], node.property.range[1]]),
          fixer.replaceTextRange(
            node.parent.parent.property.range,
            "toHaveTextContent",
          ),
        ];
      },
    });
  },
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toBe$|to(Strict)?Equal/]`](
    node,
  ) {
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => {
        if (
          node.parent.parent.parent.parent.arguments.some(isAsymmetricMatcher)
        ) {
          return null;
        }
        return [
          fixer.removeRange([node.object.range[1], node.property.range[1]]),
          fixer.replaceTextRange(
            node.parent.parent.parent.property.range,
            "toHaveTextContent",
          ),
        ];
      },
    });
  },
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toContain$|toMatch$/]`](
    node,
  ) {
    const expectedArg = node.parent.parent.parent.parent.arguments[0];
    const expectedArgSource = getSourceCode(context).getText(expectedArg);
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => [
        fixer.removeRange([node.object.range[1], node.property.range[1]]),
        fixer.replaceTextRange(
          node.parent.parent.parent.property.range,
          "toHaveTextContent",
        ),
        fixer.replaceTextRange(
          expectedArg.range,
          expectedArg.type === "Literal"
            ? expectedArg.regex
              ? expectedArgSource
              : new RegExp(
                  expectedArg.value
                    .toString()
                    .replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&"),
                ).toString()
            : `new RegExp(${expectedArgSource})`,
        ),
      ],
    });
  },
});
