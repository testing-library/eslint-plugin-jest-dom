/**
 * @fileoverview prefer toHaveAttribute over checking  getAttribute/hasAttribute
 * @author Ben Monro
 */
import { getEndWithParens, getMatcherArguments } from "../assignment-ast";
import { getSourceCode } from "../context";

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
    const [expectedArg] = getMatcherArguments(node.parent.parent);

    if (!expectedArg) {
      return;
    }

    const expectedArgSource = getSourceCode(context).getText(expectedArg);
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => {
        // text content can't contain or match `null`
        if (expectedArg.raw === "null") {
          return null;
        }

        return [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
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
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name=/toBe$|to(Strict)?Equal$/]`](
    node,
  ) {
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => [
        fixer.removeRange([
          getEndWithParens(context, node.object),
          node.property.range[1],
        ]),
        fixer.replaceTextRange(
          node.parent.parent.property.range,
          "toHaveTextContent",
        ),
      ],
    });
  },
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toBe$|to(Strict)?Equal$/]`](
    node,
  ) {
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => [
        fixer.removeRange([
          getEndWithParens(context, node.object),
          node.property.range[1],
        ]),
        fixer.replaceTextRange(
          node.parent.parent.parent.property.range,
          "toHaveTextContent",
        ),
      ],
    });
  },
  [`MemberExpression[property.name='textContent'][parent.callee.name='expect'][parent.parent.property.name='not'][parent.parent.parent.property.name=/toContain$|toMatch$/]`](
    node,
  ) {
    const [expectedArg] = getMatcherArguments(node.parent.parent.parent);

    if (!expectedArg) {
      return;
    }

    const expectedArgSource = getSourceCode(context).getText(expectedArg);
    context.report({
      node: node.parent,
      message: `Use toHaveTextContent instead of asserting on DOM node attributes`,
      fix: (fixer) => {
        // text content can't contain or match `null`
        if (expectedArg.raw === "null") {
          return null;
        }

        return [
          fixer.removeRange([
            getEndWithParens(context, node.object),
            node.property.range[1],
          ]),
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
        ];
      },
    });
  },
});
