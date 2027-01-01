import { FlatCompatRuleTester as RuleTester } from "../../rule-tester";
import * as rule from "../../../rules/prefer-to-have-style";

const errors = [
  { message: "Use toHaveStyle instead of asserting on element style" },
];
const ruleTester = new RuleTester({ parserOptions: { ecmaVersion: 2015 } });
ruleTester.run("prefer-to-have-style", rule, {
  valid: [
    `expect(el.style).toHaveProperty()`,
    `expect(el.style).toHaveProperty`,
    `fn(expect(el.style).toHaveProperty)`,
    `expect(el.style).not.toHaveProperty()`,
    `expect(el.style).not.toHaveProperty`,
    `fn(expect(el.style).not.toHaveProperty)`,
    `expect().toBe(true)`,
    `expect(el).toHaveStyle({foo:"bar"})`,
    `expect(el.style).toMatchSnapshot()`,
    `expect(el.style).toEqual(1)`,
    `expect(el.style).toEqual(foo)`,
    `expect(el.style[1]).toEqual([])`,
    `expect(el.style[1]).toEqual({})`,
    `expect(element.style[0]).toBe(new RegExp('reg'));`,
    `expect(el).toHaveAttribute("style")`,
    // custom matchers like the ones from jest-extended
    `expect(el.style.fontFamily).toEqualCaseInsensitive("arial")`,
    `expect(el.style.fontFamily).not.toEqualCaseInsensitive("arial")`,
    `expect(el.style["font-family"]).toEqualCaseInsensitive("arial")`,
    `expect(el.style["font-family"]).not.toEqualCaseInsensitive("arial")`,
    // an empty string means that the style is not set on the element, while
    // toHaveStyle checks the computed style
    `expect(el.style.display).toBe("")`,
    `expect(el.style.display).toEqual('')`,
    "expect(el.style.display).toStrictEqual(``)",
    `expect(el.style.display).not.toBe("")`,
    `expect(el.style["background-color"]).toBe("")`,
    `expect(el.style["background-color"]).not.toBe("")`,
    `expect(el.style[0]).toBe("")`,
    `expect(el.style).toHaveProperty("display", "")`,
    `expect(el.style).not.toHaveProperty("display", "")`,
    `expect(el).toHaveAttribute("style", "")`,
    // these describe the whole style declaration, rather than being a style
    `expect(el.style.cssText).toBe("color: red;")`,
    `expect(el.style.cssText).not.toBe("color: red;")`,
    `expect(el.style["cssText"]).toBe("color: red;")`,
    `expect(el.style["cssText"]).not.toBe("color: red;")`,
    `expect(el.style).toHaveProperty("cssText", "color: red;")`,
    `expect(el.style).not.toHaveProperty("cssText", "color: red;")`,
    `expect(el.style.length).toBe(1)`,
    `expect(el.style.length).not.toBe(1)`,
    `expect(el.style).toHaveProperty("length", 1)`,
    `React.useLayoutEffect(() => {
      if (foo) {
        document.body.setAttribute("style", "foo");
      }
    }, [foo]);`,
    `expect(collapse.style).not.toContain(
      expect.objectContaining({
        display: 'none',
        height: '0px',
      })
    )`,
  ],
  invalid: [
    {
      code: `expect(el.style).toContain("color: red")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).not.toContain("color: red")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toContain("")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toContain(null)`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toContain(1)`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toContain("foo-1")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: `expect(el).toHaveStyle({"foo-1": expect.anything()})`,
    },
    {
      code: `expect(el.style[0]).toBe(true)`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style[0]).toBe("a b")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style["a b"]).toBe("c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style["a b"]).not.toBe("c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style[foo.bar]).toBe("c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style[foo.bar]).not.toBe("c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: "expect(el.style[`foo`]).toBe(bar)",
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: "expect(el).toHaveStyle(`foo: ${bar}`)",
    },
    {
      code: 'expect(el.style[`foo`]).toBe("a`${b}")',
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: "expect(el).toHaveStyle(`foo: a\\`\\${b}`)",
    },
    {
      code: `expect(el.style).toHaveProperty("a b", "c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).not.toHaveProperty("a b", "c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toHaveProperty(null, "c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toHaveProperty(...foo, "c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: null,
    },
    {
      code: `expect(el.style).toHaveProperty((a, b), "c")`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: `expect(el).toHaveStyle({[(a, b)]: "c"})`,
    },
    {
      code: `expect(el).toHaveAttribute("style", ("foo: bar"))`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: `expect(el).toHaveStyle("foo: bar")`,
    },
    {
      code: `expect(el.style).toHaveProperty("foo", ("bar"))`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: `expect(el).toHaveStyle({foo: "bar"})`,
    },
    {
      code: `expect(el.style).not.toHaveProperty(("foo"), ("bar"))`,
      errors: [
        { message: "Use toHaveStyle instead of asserting on element style" },
      ],
      output: `expect(el).not.toHaveStyle({foo: "bar"})`,
    },
    {
      code: `expect((el).style.foo).toBe("bar")`,
      errors,
      output: `expect((el)).toHaveStyle({foo:"bar"})`,
    },
    {
      code: `expect((el).style["foo"]).not.toBe("bar")`,
      errors,
      output: `expect((el)).not.toHaveStyle({foo: "bar"})`,
    },
    {
      code: `expect((el).style).toHaveProperty("foo", "bar")`,
      errors,
      output: `expect((el)).toHaveStyle({foo: "bar"})`,
    },
    {
      code: `expect(a.style).toHaveProperty('transform')`,
      errors,
    },
    {
      code: `expect(a.style).not.toHaveProperty('transform')`,
      errors,
    },
    {
      code: `expect(a.style).not.toHaveProperty(\`\${foo}\`)`,
      errors,
    },
    {
      code: `expect(el.style.foo).toBe("bar")`,
      errors,
      output: `expect(el).toHaveStyle({foo:"bar"})`,
    },
    {
      code: `expect(el.style.foo).toBe(bar)`,
      errors,
      output: `expect(el).toHaveStyle({foo:bar})`,
    },
    {
      code: `expect(el.style.foo).not.toBe("bar")`,
      errors,
      output: `expect(el).not.toHaveStyle({foo:"bar"})`,
    },
    {
      code: `expect(el.style.foo).not.toBe(bar)`,
      errors,
      output: `expect(el).not.toHaveStyle({foo:bar})`,
    },
    {
      code: "expect(el.style.backgroundImage).toBe(`url(${foo})`)",
      errors,
      output: "expect(el).toHaveStyle({backgroundImage:`url(${foo})`})",
    },
    {
      code: "expect(el.style.backgroundImage).not.toBe(`url(${foo})`)",
      errors,
      output: "expect(el).not.toHaveStyle({backgroundImage:`url(${foo})`})",
    },
    {
      code: `expect(el.style).toHaveProperty("background-color", "green")`,
      errors,
      output: `expect(el).toHaveStyle({backgroundColor: "green"})`,
    },
    {
      code: `expect(el.style).not.toHaveProperty("background-color", "green")`,
      errors,
      output: `expect(el).not.toHaveStyle({backgroundColor: "green"})`,
    },
    {
      code: `expect(screen.getByTestId("foo").style["scroll-snap-type"]).toBe("x mandatory")`,
      errors,
      output: `expect(screen.getByTestId("foo")).toHaveStyle({scrollSnapType: "x mandatory"})`,
    },
    {
      code: 'expect(el.style["scroll-snap-type"]).toBe(`${x} mandatory`)',
      errors,
      output: "expect(el).toHaveStyle({scrollSnapType: `${x} mandatory`})",
    },
    {
      code: `expect(el.style["scroll-snap-type"]).not.toBe("x mandatory")`,
      errors,
      output: `expect(el).not.toHaveStyle({scrollSnapType: "x mandatory"})`,
    },
    {
      code: `expect(el.style["--my-var"]).toBe("red")`,
      errors,
      output: `expect(el).toHaveStyle({"--my-var": "red"})`,
    },
    {
      code: `expect(el.style["--my-var"]).not.toBe("red")`,
      errors,
      output: `expect(el).not.toHaveStyle({"--my-var": "red"})`,
    },
    {
      code: `expect(el.style["-webkit-transform"]).toBe("x")`,
      errors,
      output: `expect(el).toHaveStyle({"-webkit-transform": "x"})`,
    },
    {
      code: `expect(el.style).toContain("--my-var")`,
      errors,
      output: `expect(el).toHaveStyle({"--my-var": expect.anything()})`,
    },
    {
      code: `expect(el.style).not.toContain("--my-var")`,
      errors,
      output: `expect(el).not.toHaveStyle({"--my-var": expect.anything()})`,
    },
    {
      code: `expect(el.style).toHaveProperty("--my-var", "red")`,
      errors,
      output: `expect(el).toHaveStyle({"--my-var": "red"})`,
    },
    {
      code: `expect(el.style).not.toHaveProperty("--my-var", "red")`,
      errors,
      output: `expect(el).not.toHaveStyle({"--my-var": "red"})`,
    },
    {
      code: `expect(el.style[0]).toBe("--my-var")`,
      errors,
      output: `expect(el).toHaveStyle({"--my-var": expect.anything()})`,
    },
    {
      code: `expect(el.style).toContain("background-color")`,
      errors,
      output: `expect(el).toHaveStyle({backgroundColor: expect.anything()})`,
    },
    {
      code: `expect(el.style).toContain(\`background-color\`)`,
      errors,
      output: `expect(el).toHaveStyle(\`background-color\`)`,
    },
    {
      code: `expect(el.style).toContain(bar)`,
      errors,
      output: `expect(el).toHaveStyle(bar)`,
    },
    {
      code: `expect(el.style).not.toContain(\`background-color\`)`,
      errors,
      output: `expect(el).not.toHaveStyle(\`background-color\`)`,
    },
    {
      code: `expect(el.style).not.toContain(bar)`,
      errors,
      output: `expect(el).not.toHaveStyle(bar)`,
    },
    {
      code: `expect(el.style).not.toContain("background-color")`,
      errors,
      output: `expect(el).not.toHaveStyle({backgroundColor: expect.anything()})`,
    },
    {
      code: `expect(el).toHaveAttribute("style", "background-color: green; border-width: 10px; color: blue;")`,
      errors,
      output: `expect(el).toHaveStyle("background-color: green; border-width: 10px; color: blue;")`,
    },
    {
      code: `expect(imageElement.style[\`box-shadow\`]).toBe(\`inset 0px 0px 0px 400px \${c}\`)`,
      errors,
      output: `expect(imageElement).toHaveStyle(\`box-shadow: inset 0px 0px 0px 400px \${c}\`)`,
    },
    {
      code: `expect(imageElement.style[\`box-shadow\`  ]).toBe(  \`inset 0px 0px 0px 400px \${c}\`)`,
      errors,
      output: `expect(imageElement).toHaveStyle(  \`box-shadow: inset 0px 0px 0px 400px \${c}\`)`,
    },
    {
      code: `expect(imageElement.style[\`box-\${shadow}\`]).toBe("inset 0px 0px 0px 400px 40px")`,
      errors,
      output: `expect(imageElement).toHaveStyle(\`box-\${shadow}: inset 0px 0px 0px 400px 40px\`)`,
    },
    {
      code: `expect(imageElement.style[\`box-shadow\`]).not.toBe(\`inset 0px 0px 0px 400px \${c}\`)`,
      errors,
      output: `expect(imageElement).not.toHaveStyle(\`box-shadow: inset 0px 0px 0px 400px \${c}\`)`,
    },
    {
      code: `expect(imageElement.style[\`box-shadow\`]).not.toBe("inset 0px 0px 0px 400px 40px")`,
      errors,
      output: `expect(imageElement).not.toHaveStyle(\`box-shadow: inset 0px 0px 0px 400px 40px\`)`,
    },
    {
      code: `expect(element.style[1]).toEqual('padding');`,
      errors,
      output: `expect(element).toHaveStyle({padding: expect.anything()});`,
    },
    {
      code: `expect(element.style[1]).toBe(\`padding\`);`,
      errors,
      output: `expect(element).toHaveStyle({[\`padding\`]: expect.anything()});`,
    },
    {
      code: `expect(element.style[1]).not.toEqual('padding');`,
      errors,
    },
    {
      code: `expect(element.style[1]).not.toBe(\`padding\`);`,
      errors,
    },
    {
      code: `expect(element.style[1]).toBe(x);`,
      errors,
      output: `expect(element).toHaveStyle({[x]: expect.anything()});`,
    },
    {
      code: `expect(element.style[0]).toBe(1);`,
      errors,
    },
    {
      code: `expect(element.style[0]).toBe(/RegExp/);`,
      errors,
    },
    {
      code: `expect(imageElement.style[computed]).toBe(\`inset 0px 0px 0px 400px \${c}\`)`,
      errors,
      output: null,
    },
    {
      code: `expect(imageElement.style[computed]).not.toBe(\`inset 0px 0px 0px 400px \${c}\`)`,
      errors,
      output: null,
    },
    {
      code: `
        expect(myStencil({color: '--my-var'}).style).toHaveProperty(
          myStencil.vars.color,
          'var(--my-var)'
        );
      `,
      errors,
      output: `
        expect(myStencil({color: '--my-var'})).toHaveStyle({[myStencil.vars.color]: 'var(--my-var)'});
      `,
    },
    {
      code: `
        expect(myStencil({color: '--my-var'}).style).not.toHaveProperty(
          myStencil.vars.color,
          'var(--my-var)'
        );
      `,
      errors,
      output: `
        expect(myStencil({color: '--my-var'})).not.toHaveStyle({[myStencil.vars.color]: 'var(--my-var)'});
      `,
    },
    // no autofix, the matcher doesn't accept asymmetric matchers
    {
      code: `expect(el).toHaveAttribute("style", expect.stringContaining("color: red"))`,
      errors,
      output: null,
    },
  ],
});
