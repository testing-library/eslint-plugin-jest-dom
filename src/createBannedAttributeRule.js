import { getQueryNodeFrom } from "./assignment-ast";
import { removeAccessorFixer } from "./fixers";

export default ({ preferred, negatedPreferred, mixedPreferred, attributes }) =>
  (context) => {
    /**
     * Returns the value of the second argument of the given node, if it's a string literal
     * or otherwise null
     *
     * @param node
     *
     * @return {string | null}
     */
    const findSecondStringLiteralArgumentValue = (node) =>
      (node.arguments.length >= 2 &&
        node.arguments[1].type === "Literal" &&
        typeof node.arguments[1].value === "string" &&
        node.arguments[1].value) ||
      null;

    const getCorrectFunctionFor = (node, negated = false) => {
      const value = findSecondStringLiteralArgumentValue(node);
      const isMixed = mixedPreferred && (value || "").toLowerCase() === "mixed";

      if (isMixed) {
        return negated ? `not.${mixedPreferred}` : mixedPreferred;
      }

      const isTruthyValue =
        node.arguments.length === 1 ||
        node.arguments[1].value === true ||
        node.arguments[1].type !== "Literal" ||
        (value || "").toLowerCase() === "true" ||
        node.arguments[1].value === "" ||
        // any string sets a native attribute, even disabled="false"
        (node.callee.property.name === "toHaveAttribute" &&
          !node.arguments[0].value.startsWith("aria-") &&
          value !== null);

      // use the negated preference if we're using a falsy value, or a truthy
      // value with `.not`
      return isTruthyValue === negated ? negatedPreferred : preferred;
    };

    const isBannedArg = (node) =>
      node.arguments.length &&
      attributes.some((attr) => attr === node.arguments[0].value);

    //expect(el).not.toBeEnabled() => expect(el).toBeDisabled()
    return {
      [`CallExpression[callee.property.name=/${preferred}|${negatedPreferred}/][callee.object.property.name='not'][callee.object.object.callee.name='expect']`](
        node,
      ) {
        if (!negatedPreferred.startsWith("toBe")) {
          return;
        }

        const incorrectFunction = node.callee.property.name;

        const correctFunction =
          incorrectFunction === preferred ? negatedPreferred : preferred;
        context.report({
          message: `Use ${correctFunction}() instead of not.${incorrectFunction}()`,
          node,
          fix: (fixer) =>
            fixer.replaceTextRange(
              [node.callee.object.property.range[0], node.range[1]],
              `${correctFunction}()`,
            ),
        });
      },
      //expect(getByText('foo').<attribute>).toBeTruthy()
      "CallExpression[callee.property.name=/^(toBe(Truthy|Falsy|True|False)?|toEqual)$/][callee.object.callee.name='expect']"(
        node,
      ) {
        if (!node.callee.object.arguments.length) {
          return;
        }

        const {
          arguments: [{ object, property: { name } = {} }],
        } = node.callee.object;
        const matcher = node.callee.property.name;
        const matcherArg = node.arguments.length && node.arguments[0].value;
        const isComparison = matcher === "toBe" || matcher === "toEqual";
        // we can't know if a value like `toBe(isChecked)` is `true` or `false`
        const isUnknownValue =
          isComparison && node.arguments[0]?.type !== "Literal";
        if (!attributes.some((attr) => attr === name)) {
          return;
        }
        const { isDTLQuery } = getQueryNodeFrom(
          context,
          node.callee.object.arguments[0],
        );
        if (!isDTLQuery) {
          return;
        }
        const isNegated =
          matcher === "toBeFalsy" ||
          matcher === "toBeFalse" ||
          (isComparison && !isUnknownValue && matcherArg !== true);
        const correctFunction = isNegated ? negatedPreferred : preferred;
        context.report({
          node,
          message: `Use ${correctFunction}() instead of checking .${name} directly`,
          fix: (fixer) => {
            if (isUnknownValue) {
              return null;
            }

            return [
              removeAccessorFixer(
                context,
                object,
                node.callee.object.arguments[0],
              ),
              fixer.replaceTextRange(
                [node.callee.property.range[0], node.range[1]],
                `${correctFunction}()`,
              ),
            ];
          },
        });
      },
      "CallExpression[callee.property.name=/toHaveProperty|toHaveAttribute/][callee.object.property.name='not'][callee.object.object.callee.name='expect']"(
        node,
      ) {
        if (!isBannedArg(node)) {
          return;
        }

        const correctFunction = getCorrectFunctionFor(node, true);

        const incorrectFunction = node.callee.property.name;

        const message = `Use ${correctFunction}() instead of not.${incorrectFunction}(${node.arguments
          .map(({ raw, name }) => raw || name)
          .join(", ")})`;

        context.report({
          message,
          node,
          fix: (fixer) => {
            // `.not.toHaveAttribute("disabled", "true")` also passes for
            // disabled="", and `.not.toHaveProperty("disabled", "false")`
            // passes for any boolean
            const isSafe =
              node.arguments.length === 1 ||
              correctFunction === `not.${mixedPreferred}` ||
              (incorrectFunction === "toHaveProperty" &&
                typeof node.arguments[1].value === "boolean") ||
              // "true" is the only value that sets an aria attribute
              (incorrectFunction === "toHaveAttribute" &&
                node.arguments[0].value.startsWith("aria-") &&
                node.arguments[1].value === "true");

            if (!isSafe) {
              return null;
            }

            return fixer.replaceTextRange(
              [node.callee.object.property.range[0], node.range[1]],
              `${correctFunction}()`,
            );
          },
        });
      },
      "CallExpression[callee.object.callee.name='expect'][callee.property.name=/toHaveProperty|toHaveAttribute/]"(
        node,
      ) {
        if (!isBannedArg(node)) {
          return;
        }

        const { isDTLQuery } = getQueryNodeFrom(
          context,
          node.callee.object.arguments[0],
        );

        if (!isDTLQuery) {
          return;
        }
        const correctFunction = getCorrectFunctionFor(node);

        const incorrectFunction = node.callee.property.name;

        const message = `Use ${correctFunction}() instead of ${incorrectFunction}(${node.arguments
          .map(({ raw, name }) => raw || name)
          .join(", ")})`;

        const secondArgIsLiteral =
          node.arguments.length === 2 && node.arguments[1].type === "Literal";

        context.report({
          node: node.callee.property,
          message,
          fix: (fixer) => {
            if (node.arguments.length === 1 || secondArgIsLiteral) {
              return [
                fixer.replaceTextRange(
                  [node.callee.property.range[0], node.range[1]],
                  `${correctFunction}()`,
                ),
              ];
            }

            return null;
          },
        });
      },
    };
  };
