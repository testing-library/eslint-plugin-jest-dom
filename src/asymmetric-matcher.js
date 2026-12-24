// `expect.stringContaining(...)`, `expect.not.stringMatching(...)`, `expect.any(...)`, etc.
export const isAsymmetricMatcher = (node) => {
  if (node.type !== "CallExpression") {
    return false;
  }
  let callee = node.callee;
  while (callee.type === "MemberExpression") {
    callee = callee.object;
  }
  return callee.type === "Identifier" && callee.name === "expect";
};
