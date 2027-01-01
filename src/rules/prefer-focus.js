/**
 * @fileoverview prefer toHaveFocus over checking activeElementa
 * @author Ben Monro
 */

import { getArgumentText, removeArgumentsFixer } from "../fixers";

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
  const replaceMatcher = (fixer, matcherCall) => [
    fixer.replaceText(matcherCall.callee.property, "toHaveFocus"),
    removeArgumentsFixer(context, matcherCall),
  ];

  const reportActual = (node, matcher) => {
    const matcherCall = matcher.parent;

    // bail if the matcher is not being called with at least one argument
    if (matcherCall.callee !== matcher || matcherCall.arguments.length === 0) {
      return;
    }

    // toHaveFocus throws if it's not given an element
    if (matcherCall.arguments[0].value === null) {
      return;
    }

    context.report({
      node: node.parent,
      message: `Use toHaveFocus instead of checking activeElement`,
      fix: (fixer) => [
        fixer.replaceText(
          node,
          getArgumentText(context, matcherCall.arguments[0]),
        ),
        ...replaceMatcher(fixer, matcherCall),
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
      reportActual(node, node.parent.parent.parent);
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
      reportActual(node, node.parent.parent);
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
