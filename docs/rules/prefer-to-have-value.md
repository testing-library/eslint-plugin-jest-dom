# jest-dom/prefer-to-have-value

📝 Prefer toHaveValue over checking element.value.

💼 This rule is enabled in the ✅ `recommended` config.

🔧 This rule is automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/latest/user-guide/command-line-interface#--fix).

<!-- end auto-generated rule header -->

This rule is an autofixable rule that encourages the use of toHaveValue over checking the value attribute.

## Rule Details

This rule checks for usages of `.value` or `.toHaveAttribute("value")`.
The only valid use case is when using greater/less than
matchers since there isn't any equivalent use with `toHaveValue`

Examples of **incorrect** code for this rule:

```js
expect(element).toHaveAttribute("value", "foo");
expect(element).toHaveProperty("value", "foo");
expect(element).toHaveAttribute("aria-valuenow", "5");
expect(element.value).toBe("foo");
expect(element["aria-valuenow"]).toBe("foo");
expect(element.value).not.toEqual("foo");
expect(element.value).not.toStrictEqual("foo");
```

Examples of **correct** code for this rule:

```js
expect(element).toHaveValue("foo");
expect(element.value).toBeGreaterThan(2);
expect(element.value).toBeLessThan(2);
```

Checks of the `aria-valuenow` attribute are reported, but not autofixed, because
the expected value depends on the element. `toHaveValue` compares with a number
for a `<div>` with the role `meter`, `progressbar`, `slider` or `spinbutton`,
and with a string for an `<input type="range">`:

```js
// <div role="slider" aria-valuenow="5"></div>
expect(element).toHaveValue(5);

// <input type="range" value="5" aria-valuenow="5" />
expect(element).toHaveValue("5");
```

## When Not To Use It

If you don't care about using built in matchers for checking attributes on dom
elements.

## Further Reading

- [jest-dom toHaveValue](https://github.com/testing-library/jest-dom#tohavevalue)
- [getAttribute](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute)
- [hasAttribute](https://developer.mozilla.org/en-US/docs/Web/API/Element/hasAttribute)
