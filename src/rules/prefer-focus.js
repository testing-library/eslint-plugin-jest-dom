/**
 * @fileoverview prefer toHaveFocus over checking activeElementa
 * @author Ben Monro
 */

import { getSourceCode } from "../context";

const variantsOfDoc = [
  // document:
  `[object.name=document]`,
  // window.document || global.document:
  `[object.object.name=/(global|window)$/][object.property.name=document]`,
  // global.window.document:
  `[object.object.object.name='global'][object.object.property.name='window'][object.property.name=document]`,
];

export const meta = {
  docs: {
    url: "prefer-focus",
    description: "prefer toHaveFocus over checking document.activeElement",
    category: "Best Practices",
    recommended: true,
  },
  fixable: "code",
};

export const create = (context) => {
  // replaces the whole matcher call, as its arguments can end with a comma
  const replaceMatcher = (fixer, matcherCall) =>
    fixer.replaceTextRange(
      [matcherCall.callee.property.range[0], matcherCall.range[1]],
      "toHaveFocus()",
    );

  const reportActual = (node, matcherCall) => {
    const [element] = matcherCall.arguments;

    if (!element) {
      return;
    }

    context.report({
      node: node.parent,
      message: `Use toHaveFocus instead of checking activeElement`,
      fix: (fixer) => [
        fixer.replaceText(node, getSourceCode(context).getText(element)),
        replaceMatcher(fixer, matcherCall),
      ],
    });
  };

  const reportExpected = (node) => {
    context.report({
      node: node.parent,
      message: `Use toHaveFocus instead of checking activeElement`,
      fix: (fixer) => replaceMatcher(fixer, node.parent),
    });
  };

  return {
    [variantsOfDoc
      .map(
        (variant) =>
          `MemberExpression${variant}[property.name='activeElement'][parent.parent.object.callee.name='expect'][parent.parent.property.name='not'][parent.parent.parent.property.name=/to(Be|(Strict)?Equal)$/]`,
      )
      .join(", ")](node) {
      reportActual(node, node.parent.parent.parent.parent);
    },
    [variantsOfDoc
      .map(
        (variant) =>
          `MemberExpression${variant}[property.name='activeElement'][parent.callee.object.object.callee.name='expect'][parent.callee.property.name=/to(Be|(Strict)?Equal)$/]`,
      )
      .join(", ")](node) {
      reportExpected(node);
    },
    [variantsOfDoc
      .map(
        (variant) =>
          `MemberExpression${variant}[property.name='activeElement'][parent.callee.name='expect'][parent.parent.property.name=/to(Be|(Strict)?Equal)$/]`,
      )
      .join(", ")](node) {
      reportActual(node, node.parent.parent.parent);
    },
    [variantsOfDoc
      .map(
        (variant) =>
          `MemberExpression${variant}[property.name='activeElement'][parent.callee.object.callee.name='expect'][parent.callee.property.name=/to(Be|(Strict)?Equal)$/]`,
      )
      .join(", ")](node) {
      reportExpected(node);
    },
  };
};
