/**
 * @fileoverview prefer toHaveFocus over checking document.activeElement
 * @author Ben Monro
 */

import { FlatCompatRuleTester as RuleTester } from "../../rule-tester";
import * as rule from "../../../rules/prefer-focus";

const ruleTester = new RuleTester({ parserOptions: { ecmaVersion: 2017 } });
ruleTester.run("prefer-focus", rule, {
  valid: [
    `expect().toBe(true)`,
    `expect(input).not.toHaveFocus();`,
    `expect(input).toHaveFocus();`,
    `expect(document.activeElement).toBeNull()`,
    `expect(document.activeElement).not.toBeNull()`,
    `foo(expect(document.activeElement).toBe)`,
    `expect(document.activeElement).toBe`,
    `expect(document.activeElement).toBe()`,
    `expect(document.activeElement).not.toBe()`,
    `expect(document.activeElement).toBe(null)`,
    `expect(document.activeElement).not.toBe(null)`,
    `expect(document.activeElement).toEqual(null)`,
    `expect(window.document.activeElement).not.toStrictEqual(null)`,
  ],

  invalid: [
    {
      code: "expect(document.activeElement).toBe(foo)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: `expect(document.activeElement).toBe(getByText('Foo'))`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(getByText('Foo')).toHaveFocus()`,
    },
    {
      code: `expect(document.activeElement).not.toBe(getByText('Foo'))`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(getByText('Foo')).not.toHaveFocus()`,
    },
    {
      code: "expect(document.activeElement).not.toBe(foo)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).not.toHaveFocus()",
    },
    {
      code: "expect(foo).not.toBe(document.activeElement)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).not.toHaveFocus()",
    },
    {
      code: "expect(window.document.activeElement).toBe(foo)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: "expect(global.window.document.activeElement).toBe(foo)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: "expect(global.document.activeElement).toBe(foo)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: "expect(foo).toBe(global.document.activeElement)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: "expect(foo).toBe(window.document.activeElement)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },

    {
      code: "expect(foo).toBe(global.window.document.activeElement)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: "expect(foo).toBe(document.activeElement)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },

    {
      code: "expect(foo).toEqual(document.activeElement)",
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: "expect(foo).toHaveFocus()",
    },
    {
      code: `expect(document.activeElement).toBe(foo,)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(foo).toHaveFocus()`,
    },
    {
      code: `expect(document.activeElement).not.toBe(foo,)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(foo).not.toHaveFocus()`,
    },
    {
      code: `expect(document.activeElement).toBe(getByText('Foo'),)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(getByText('Foo')).toHaveFocus()`,
    },
    {
      code: `expect(document.activeElement).not.toBe(getByText('Foo'),)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(getByText('Foo')).not.toHaveFocus()`,
    },
    {
      code: `expect(foo).toBe(document.activeElement,)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(foo).toHaveFocus()`,
    },
    {
      code: `expect(foo).not.toBe(document.activeElement,)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(foo).not.toHaveFocus()`,
    },
    {
      code: `expect(document.activeElement).toBe(
  screen.getByRole('button', { name: 'Save' }),
)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus()`,
    },
    {
      code: `expect((document.activeElement)).toBe(getByText('Foo'))`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect((getByText('Foo'))).toHaveFocus()`,
    },
    {
      code: `(expect(foo).toBe)(document.activeElement)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `(expect(foo).toHaveFocus)()`,
    },
    {
      code: `(expect(document.activeElement).toBe)(foo)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `(expect(foo).toHaveFocus)()`,
    },
    {
      code: `(expect(document.activeElement).not.toBe)(foo,)`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `(expect(foo).not.toHaveFocus)()`,
    },
    {
      code: `expect(document.activeElement).toBe((first, foo))`,
      errors: [
        {
          message: "Use toHaveFocus instead of checking activeElement",
        },
      ],
      output: `expect((first, foo)).toHaveFocus()`,
    },
  ],
});
