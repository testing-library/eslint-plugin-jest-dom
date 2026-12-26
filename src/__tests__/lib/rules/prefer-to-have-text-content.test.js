/* eslint-disable no-template-curly-in-string */
/**
 * @fileoverview Prefer toHaveTextContent over checking element.textContent
 * @author Ben Monro
 */

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

import { FlatCompatRuleTester as RuleTester } from "../../rule-tester";
import * as rule from "../../../rules/prefer-to-have-text-content";

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester({ parserOptions: { ecmaVersion: 2015 } });
ruleTester.run("prefer-to-have-text-content", rule, {
  valid: [
    `expect().toBe(true)`,
    `expect(string).toBe("foo")`,
    `expect(element).toHaveTextContent("foo")`,
    `expect(container.lastNode).toBe("foo")`,
    // custom matchers like the ones from jest-extended
    `expect(element.textContent).toEqualIgnoringWhitespace("foo bar")`,
    `expect(element.textContent).not.toEqualIgnoringWhitespace("foo bar")`,
  ],

  invalid: [
    {
      code: 'expect(element.textContent).toBe("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).toHaveTextContent("foo")`,
    },
    {
      code: 'expect(element.textContent).not.toBe("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).not.toHaveTextContent("foo")`,
    },
    {
      code: 'expect(screen.getByText("foo").textContent).toBe("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(screen.getByText("foo")).toHaveTextContent("foo")`,
    },
    {
      code: 'expect(container.firstChild.textContent).toBe("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(container.firstChild).toHaveTextContent("foo")`,
    },
    {
      code: 'expect(element.textContent).toEqual("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).toHaveTextContent("foo")`,
    },
    {
      code: 'expect(element.textContent).toContain("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).toHaveTextContent(/foo/)`,
    },
    {
      code: 'expect(element.textContent).toContain("$42/month?")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "expect(element).toHaveTextContent(/\\$42\\/month\\?/)",
    },
    {
      code: "expect(element.textContent).toContain(100)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).toHaveTextContent(/100/)`,
    },
    {
      code: 'expect(container.firstChild.textContent).toContain("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(container.firstChild).toHaveTextContent(/foo/)`,
    },
    {
      code: `expect(container.textContent).toContain(FOO.bar)`,
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(container).toHaveTextContent(FOO.bar)`,
    },
    {
      code: `expect(container.textContent).not.toContain(FOO.bar)`,
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(container).not.toHaveTextContent(FOO.bar)`,
    },
    {
      code: "expect(container.textContent).toContain(`${FOO.bar} baz`)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "expect(container).toHaveTextContent(`${FOO.bar} baz`)",
    },
    {
      code: `expect(container.textContent).toContain(bazify(FOO.bar))`,
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(container).toHaveTextContent(bazify(FOO.bar))`,
    },
    {
      code: 'expect(element.textContent).toMatch("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).toHaveTextContent(/foo/)`,
    },
    {
      code: "expect(element.textContent).toMatch(/foo bar/)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "expect(element).toHaveTextContent(/foo bar/)",
    },
    {
      code: "expect(element.textContent).not.toMatch(/foo bar/)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "expect(element).not.toHaveTextContent(/foo bar/)",
    },
    {
      code: 'expect(element.textContent).not.toMatch("foo")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).not.toHaveTextContent(/foo/)`,
    },
    {
      code: 'expect(element.textContent).not.toMatch("$42/month?")',
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `expect(element).not.toHaveTextContent(/\\$42\\/month\\?/)`,
    },
    {
      // A variable can hold a string or a RegExp, and toHaveTextContent
      // accepts both, so it is kept as it is: `new RegExp(price)` would
      // read a price like "$42?" as a pattern.
      code: "expect(element.textContent).toMatch(price)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "expect(element).toHaveTextContent(price)",
    },
    {
      code: "expect(element.textContent).not.toMatch(price)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "expect(element).not.toHaveTextContent(price)",
    },
    {
      // toHaveTextContent calls `.test()` on the regex it gets, so a shared
      // regex with the g or y flag is copied to keep each check independent.
      code: "const ERR = /error/gi; expect(element.textContent).toMatch(ERR)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output:
        "const ERR = /error/gi; expect(element).toHaveTextContent(new RegExp(ERR))",
    },
    {
      code: "const ERR = /error/y; it('x', () => { expect(element.textContent).not.toMatch(ERR) })",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output:
        "const ERR = /error/y; it('x', () => { expect(element).not.toHaveTextContent(new RegExp(ERR)) })",
    },
    {
      code: `const ERR = new RegExp("error", "g"); expect(element.textContent).toMatch(ERR)`,
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `const ERR = new RegExp("error", "g"); expect(element).toHaveTextContent(new RegExp(ERR))`,
    },
    {
      code: `const ERR = RegExp("error", "g"); expect(element.textContent).toMatch(ERR)`,
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `const ERR = RegExp("error", "g"); expect(element).toHaveTextContent(new RegExp(ERR))`,
    },
    {
      code: `const ERR = new RegExp("error"); expect(element.textContent).toMatch(ERR)`,
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: `const ERR = new RegExp("error"); expect(element).toHaveTextContent(ERR)`,
    },
    {
      code: "const ERR = /error/i; expect(element.textContent).toMatch(ERR)",
      errors: [
        {
          message:
            "Use toHaveTextContent instead of asserting on DOM node attributes",
        },
      ],
      output: "const ERR = /error/i; expect(element).toHaveTextContent(ERR)",
    },
  ],
});
