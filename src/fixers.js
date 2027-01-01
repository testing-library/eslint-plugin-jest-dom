import { getSourceCode } from "./context";

/**
 * Gets the source of the given `node` for use as an argument, wrapping it in
 * parentheses if it would otherwise be parsed as multiple arguments.
 */
export const getArgumentText = (context, node) => {
  const text = getSourceCode(context).getText(node);

  return node.type === "SequenceExpression" ? `(${text})` : text;
};

/**
 * Removes everything that comes after `object` in `node`, such as the
 * `.style.color` in `el.style.color`, or the `.getAttribute("id")` in
 * `el.getAttribute("id")`.
 *
 * Any parentheses around `object` are kept, as they aren't part of its range.
 */
export const removeAccessorFixer = (context, object, node) => {
  const accessToken = getSourceCode(context).getTokenAfter(
    object,
    (token) => token.value !== ")",
  );

  return { range: [accessToken.range[0], node.range[1]], text: "" };
};

/**
 * Replaces all the arguments of the given function call with the given source
 * texts, including any parentheses around them and a trailing comma.
 */
export const replaceArgumentsFixer = (context, call, args) => {
  const openingParen = getSourceCode(context).getTokenAfter(
    call.callee,
    (token) => token.value === "(",
  );

  return {
    range: [openingParen.range[0], call.range[1]],
    text: `(${args.join(", ")})`,
  };
};

/**
 * Removes all the arguments from the given function call, including any
 * parentheses around them and a trailing comma.
 */
export const removeArgumentsFixer = (context, call) =>
  replaceArgumentsFixer(context, call, []);
