/**
 * @fileoverview prefer toHaveAttribute over checking  getAttribute/hasAttribute
 * @author Ben Monro
 */
import { getScope, getSourceCode } from "../context";

// A regex with the g or y flag keeps `lastIndex` between `.test()` calls.
// toMatch makes its own copy, but toHaveTextContent uses the one it gets,
// so a shared regex like that is copied with `new RegExp()`.
const isStatefulRegex = (context, node) => {
  if (node.type !== "Identifier") {
    return false;
  }
  let scope = getScope(context, node);
  while (scope && !scope.set.has(node.name)) {
    scope = scope.upper;
  }
  const init = scope?.set.get(node.name).defs[0]?.node.init;
  // `/error/g`, `new RegExp("error", "g")` or `RegExp("error", "g")`
  const flags =
    init?.callee?.name === "RegExp"
      ? init.arguments[1]?.value
      : init?.regex?.flags;
  return /[gy]/.test(flags ?? "");
};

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
              : isStatefulRegex(context, expectedArg)
                ? `new RegExp(${expectedArgSource})`
                : expectedArgSource,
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
        fixer.removeRange([node.object.range[1], node.property.range[1]]),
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
        fixer.removeRange([node.object.range[1], node.property.range[1]]),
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
            : isStatefulRegex(context, expectedArg)
              ? `new RegExp(${expectedArgSource})`
              : expectedArgSource,
        ),
      ],
    });
  },
});
