/**
 * @fileoverview Prefer toBeEmptyDOMElement over checking innerHTML
 * @author Ben Monro
 */

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

import { FlatCompatRuleTester as RuleTester } from "../../rule-tester";
import * as rule from "../../../rules/prefer-to-have-value";

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester({ parserOptions: { ecmaVersion: 2020 } });

const errors = [{ messageId: "use-to-have-value" }];
const suggestValues = (...suggestions) => [
  {
    messageId: "use-to-have-value",
    suggestions: suggestions.map(([value, output]) => ({
      messageId: "replace-with-to-have-value",
      data: { value },
      output,
    })),
  },
];
ruleTester.run("prefer-to-have-value", rule, {
  valid: [
    `expect().toBe(true)`,
    `expect(screen.getByRole("radio").value).toEqual("foo")`,
    `expect(screen.queryAllByRole("checkbox")[0].value).toStrictEqual("foo")`,
    `async function x() { expect((await screen.findByRole("button")).value).toBe("foo") }`,

    `expect(element).toHaveValue('foo')`,
    `expect(element.value).toBeGreaterThan(2);`,
    `expect(element.value).toBeLessThan(2);`,

    `expect(element).toHaveAttribute('my-value', 'foo')`,
    `expect(element).not.toHaveAttribute('my-value', 'foo')`,
    `expect(element).not.toHaveAttribute('data-value', 'foo')`,
    `expect(element).not.toHaveAttribute('data-aria-valuenow', 'foo')`,
    `expect(result).not.toHaveProperty('newvalue', 'foo')`,
    `expect(element).toHavePropertyValue('value', 'foo')`,
    `expect(element).not.toHavePropertyValue('value', 'foo')`,

    `const element = document.getElementById('asdfasf');
    expect(element.value).toEqual('foo');`,

    `const element = document.getElementById('asdfasf');
    expect(element['aria-valuenow']).toEqual('foo');`,

    `let element;
    element = someOtherFunction();
    expect(element.value).toStrictEqual('foo');`,

    `const element = { value: 'foo' };
    expect(element.value).toBe('foo');`,

    `expect(screen.getByRole("radio").value).not.toEqual("foo")`,
    `expect(screen.queryAllByRole("checkbox")[0].value).not.toStrictEqual("foo")`,
    `async function x() { expect((await screen.findByRole("button")).value).not.toBe("foo") }`,

    `const element = document.getElementById('asdfasf');
    expect(element.value).not.toEqual('foo');`,

    `let element;
    element = someOtherFunction();
    expect(element.value).not.toStrictEqual('foo');`,

    `let element;
    element = someOtherFunction();
    expect(element['aria-valuenow']).not.toStrictEqual('foo');`,

    `const element = { value: 'foo' };
    expect(element.value).not.toBe('foo');`,
    `
      const res = makePath()();
      expect(res.value).toEqual('/repositories/create');
    `,
  ],
  invalid: [
    {
      code: `expect(element).toHaveAttribute("value", ("foo"))`,
      errors,
      output: `expect(element).toHaveValue("foo")`,
    },
    {
      code: `expect(element).not.toHaveProperty(("value"), (a, b))`,
      errors,
      output: `expect(element).not.toHaveValue((a, b))`,
    },
    {
      code: `expect(element).toHaveAttribute('value', 'foo')`,
      errors,
      output: `expect(element).toHaveValue('foo')`,
    },
    {
      code: `expect(element).toHaveAttribute('aria-valuenow', '5')`,
      errors: suggestValues(
        [`'5'`, `expect(element).toHaveValue('5')`],
        [`5`, `expect(element).toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "5")`,
      errors: suggestValues(
        [`"5"`, `expect(screen.getByRole("progressbar")).toHaveValue("5")`],
        [`5`, `expect(screen.getByRole("progressbar")).toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).toHaveProperty("value", "foo")`,
      errors,
      output: `expect(element).toHaveValue("foo")`,
    },
    {
      code: `expect(element).toHaveProperty("aria-valuenow", "5")`,
      errors: suggestValues(
        [`"5"`, `expect(element).toHaveValue("5")`],
        [`5`, `expect(element).toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).not.toHaveAttribute('value', 'foo')`,
      errors,
      output: `expect(element).not.toHaveValue('foo')`,
    },
    {
      code: `expect(element).not.toHaveAttribute('aria-valuenow', '5')`,
      errors: suggestValues(
        [`'5'`, `expect(element).not.toHaveValue('5')`],
        [`5`, `expect(element).not.toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).not.toHaveProperty("value", "foo")`,
      errors,
      output: `expect(element).not.toHaveValue("foo")`,
    },
    {
      code: `expect(element).not.toHaveProperty("aria-valuenow", "5")`,
      errors: suggestValues(
        [`"5"`, `expect(element).not.toHaveValue("5")`],
        [`5`, `expect(element).not.toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute("aria-valuenow", "-2.50")`,
      errors: suggestValues(
        [`"-2.50"`, `expect(element).toHaveValue("-2.50")`],
        [`-2.5`, `expect(element).toHaveValue(-2.5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute(("aria-valuenow"), ("5"),)`,
      errors: suggestValues(
        [`"5"`, `expect(element).toHaveValue("5")`],
        [`5`, `expect(element).toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).toHaveProperty("aria-valuenow", 5)`,
      errors: suggestValues(
        [`"5"`, `expect(element).toHaveValue("5")`],
        [`5`, `expect(element).toHaveValue(5)`],
      ),
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute("aria-valuenow", "")`,
      errors: suggestValues([`""`, `expect(element).toHaveValue("")`]),
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute("aria-valuenow", "foo")`,
      errors: suggestValues([`"foo"`, `expect(element).toHaveValue("foo")`]),
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute("aria-valuenow", value)`,
      errors,
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute("aria-valuenow", null)`,
      errors,
      output: null,
    },
    //==========================================================================
    {
      code: `expect(screen.getByRole("textbox").value).toEqual("foo")`,
      errors,
      output: `expect(screen.getByRole("textbox")).toHaveValue("foo")`,
    },
    {
      code: `expect(screen.getByRole("textbox")['aria-valuenow']).toEqual("foo")`,
      errors,
      output: `expect(screen.getByRole("textbox")).toHaveValue("foo")`,
    },
    {
      code: `expect(screen.getByRole("textbox")[ 'aria-valuenow'] /* comment */).toEqual("foo")`,
      errors,
      output: `expect(screen.getByRole("textbox") /* comment */).toHaveValue("foo")`,
    },
    {
      code: `expect(screen.queryByRole("dropdown").value).toEqual("foo")`,
      errors,
      output: `expect(screen.queryByRole("dropdown")).toHaveValue("foo")`,
    },
    {
      code: `async function x() { expect((await screen.findByRole("textbox")).value).toEqual("foo") }`,
      errors,
      output: `async function x() { expect((await screen.findByRole("textbox"))).toHaveValue("foo") }`,
    },
    {
      code: `const element = screen.getByRole("textbox"); expect(element.value).toBe("foo");`,
      errors,
      output: `const element = screen.getByRole("textbox"); expect(element).toHaveValue("foo");`,
    },
    {
      code: `expect(screen.getByRole("textbox").value).not.toEqual("foo")`,
      errors,
      output: `expect(screen.getByRole("textbox")).not.toHaveValue("foo")`,
    },
    {
      code: `expect(screen.getByRole("textbox")['aria-valuenow']).not.toEqual("foo")`,
      errors,
      output: `expect(screen.getByRole("textbox")).not.toHaveValue("foo")`,
    },
    {
      code: `expect(screen.getByRole("textbox")[ 'aria-valuenow' ]).not.toEqual("foo")`,
      errors,
      output: `expect(screen.getByRole("textbox")).not.toHaveValue("foo")`,
    },
    {
      code: `expect(screen.queryByRole("dropdown").value).not.toEqual("foo")`,
      errors,
      output: `expect(screen.queryByRole("dropdown")).not.toHaveValue("foo")`,
    },
    {
      code: `async function x() { expect((await screen.getByRole("textbox")).value).not.toEqual("foo") }`,
      errors,
      output: `async function x() { expect((await screen.getByRole("textbox"))).not.toHaveValue("foo") }`,
    },
    {
      code: `async function x() { expect((await screen.getByRole("textbox"))['aria-valuenow']).not.toEqual("foo") }`,
      errors,
      output: `async function x() { expect((await screen.getByRole("textbox"))).not.toHaveValue("foo") }`,
    },
    {
      code: `const element = screen.getByRole("textbox"); expect(element.value).not.toBe("foo");`,
      errors,
      output: `const element = screen.getByRole("textbox"); expect(element).not.toHaveValue("foo");`,
    },
    // no autofix, the matcher doesn't accept asymmetric matchers
    {
      code: `expect(screen.getByRole("textbox").value).toEqual(expect.stringContaining("foo"))`,
      errors,
      output: null,
    },
    {
      code: `expect(screen.getByRole("textbox").value).not.toEqual(expect.stringContaining("foo"))`,
      errors,
      output: null,
    },
    {
      code: `expect(screen.getByRole("textbox")['aria-valuenow']).toEqual(expect.any(String))`,
      errors,
      output: null,
    },
    {
      code: `expect(screen.getByRole("textbox")['aria-valuenow']).not.toEqual(expect.any(String))`,
      errors,
      output: null,
    },
    {
      code: `expect(element).toHaveAttribute("value", expect.stringContaining("foo"))`,
      errors,
      output: null,
    },
  ],
});
