const directive = /^\s*(oxlint-|eslint-|@ts-expect-error)/;

const declarations = new Set([
  "FunctionDeclaration",
  "ClassDeclaration",
  "MethodDefinition",
  "PropertyDefinition",
  "TSInterfaceDeclaration",
  "TSTypeAliasDeclaration",
  "TSPropertySignature",
  "TSMethodSignature",
  "ExportNamedDeclaration",
  "ExportDefaultDeclaration",
]);

/** A constant inside a function gets a clear name in place of a comment. */
function isDocumentable(node) {
  if (node.type === "VariableDeclaration") return node.parent.type === "Program";
  if (node.type === "Property") return node.method;
  return declarations.has(node.type);
}

function isJsdoc(comment) {
  return comment.type === "Block" && comment.value.startsWith("*");
}

const jsdocOnly = {
  create(context) {
    const { sourceCode } = context;
    const documentableStarts = new Set();

    function collect(node) {
      if (isDocumentable(node)) documentableStarts.add(node.range[0]);
    }

    function report() {
      for (const comment of sourceCode.getAllComments()) {
        if (comment.type === "Shebang" || directive.test(comment.value)) continue;
        const next = sourceCode.getTokenAfter(comment);
        if (isJsdoc(comment) && next && documentableStarts.has(next.range[0])) continue;
        context.report({
          loc: comment.loc,
          message: "Use a clear name, or a JSDoc comment directly above a declaration.",
        });
      }
    }

    const visitor = { VariableDeclaration: collect, Property: collect, "Program:exit": report };
    for (const type of declarations) visitor[type] = collect;
    return visitor;
  },
};

/** A function that reads its own "this", or yields, cannot become an arrow function. */
function needsFunctionKeyword(node, sourceCode) {
  return node.generator || /\b(this|arguments|new\.target)\b/.test(sourceCode.getText(node.body));
}

function isMethod({ type, value, method, kind }, node) {
  if (value !== node) return false;
  return type === "MethodDefinition" || method || kind === "get" || kind === "set";
}

function toArrow(node, sourceCode) {
  const text = sourceCode.getText(node);
  const start = node.range[0];
  const name = node.id?.name;
  const callsItself = name && new RegExp(`\\b${name}\\b`).test(sourceCode.getText(node.body));
  const isSafePlace = [
    "CallExpression",
    "NewExpression",
    "ReturnStatement",
    "VariableDeclarator",
    "Property",
    "JSXExpressionContainer",
  ].includes(node.parent.type);
  if (callsItself || node.typeParameters || !isSafePlace) return undefined;

  const signature = text.slice(text.indexOf("("), node.body.range[0] - start).trimEnd();
  return `${node.async ? "async " : ""}${signature} => ${sourceCode.getText(node.body)}`;
}

const functionStyle = {
  meta: { fixable: "code" },
  create(context) {
    const { sourceCode } = context;

    return {
      FunctionExpression(node) {
        if (isMethod(node.parent, node) || needsFunctionKeyword(node, sourceCode)) return;
        const arrow = toArrow(node, sourceCode);
        context.report({
          node,
          message:
            "Use an arrow function for a function that is passed as a value: items.map((item) => ...).",
          fix: arrow && ((fixer) => fixer.replaceText(node, arrow)),
        });
      },
      VariableDeclarator(node) {
        if (node.init?.type !== "ArrowFunctionExpression") return;
        const declaration = node.parent;
        const owner = declaration.parent.type;
        if (owner !== "Program" && owner !== "ExportNamedDeclaration") return;
        context.report({ node, message: "Use a function declaration at the top level of a file." });
      },
    };
  },
};

function readAttribute(element, name) {
  return element.attributes.find((attribute) => attribute.name?.name === name)?.value;
}

const textOnlyButton = {
  create(context) {
    return {
      JSXElement({ openingElement, children }) {
        if (openingElement.name.name !== "Button") return;
        const size = readAttribute(openingElement, "size")?.value;
        if (typeof size === "string" && size.startsWith("icon")) return;
        for (const child of children) {
          if (child.type !== "JSXElement") continue;
          if (!/^(svg|img)$|Icon$/.test(child.openingElement.name.name)) continue;
          context.report({
            node: child,
            message:
              'A button has text only. For an icon button, set size="icon" and an aria-label.',
          });
        }
      },
    };
  },
};

const localizedLinks = {
  create(context) {
    const message = "Build a page address with localizePath, so the link keeps the language.";

    return {
      JSXAttribute({ name, value }) {
        if (name.name !== "href" || value?.type !== "Literal") return;
        if (String(value.value).startsWith("/")) context.report({ node: value, message });
      },
      Literal(node) {
        if (/^\/id(\/|#|$)/.test(node.value)) context.report({ node, message });
      },
      TemplateElement(node) {
        if (/^\/id(\/|#|$)/.test(node.value.raw)) context.report({ node, message });
      },
    };
  },
};

const classBans = [
  {
    pattern: /(?:^|\s)\S*hover:-?(?:translate|scale|rotate|skew|shadow|blur|-?m[trblxy]?)-/,
    message: "Hover changes color only.",
  },
  {
    pattern: /(?:^|\s)\S*active:-?(?:translate|scale)-/,
    message: "Use the pressable utility for press feedback.",
  },
  {
    pattern: /(?:^|\s)(?:\S+:)?font-(?:bold|extrabold|black)(?:\s|$)/,
    message: "Text is never bold. Use font-medium, or a type-* utility.",
  },
  {
    pattern: /(?:^|\s)(?:\S+:)?uppercase(?:\s|$)/,
    message: "Only type-label-mono is uppercase.",
  },
  {
    pattern: /(?:^|\s)(?:\S+:)?(?:backdrop-blur|blur-(?!in))\S*/,
    message: "Only the sticky header has blur, and it uses the glass utility.",
  },
];

const designClasses = {
  create(context) {
    function check(node, text) {
      for (const { pattern, message } of classBans) {
        if (pattern.test(text)) context.report({ node, message });
      }
    }

    return {
      Literal(node) {
        if (typeof node.value === "string") check(node, node.value);
      },
      TemplateElement(node) {
        check(node, node.value.raw);
      },
    };
  },
};

function isPageTitle({ parent }) {
  return parent.type === "Property" && ["title", "template"].includes(parent.key.name);
}

const plainCopy = {
  create(context) {
    function check(node, text) {
      const mark = text.match(/[→←•—]/) ?? (isPageTitle(node) ? null : text.match(/·/));
      if (!mark) return;
      context.report({
        node,
        message: `Do not use "${mark[0]}" in text that people read. Use words, or two sentences.`,
      });
    }

    return {
      Literal(node) {
        if (typeof node.value === "string") check(node, node.value);
      },
      TemplateElement(node) {
        check(node, node.value.raw);
      },
      JSXText(node) {
        check(node, node.value);
      },
    };
  },
};

export default {
  meta: { name: "halmahera" },
  rules: {
    "jsdoc-only": jsdocOnly,
    "function-style": functionStyle,
    "text-only-button": textOnlyButton,
    "localized-links": localizedLinks,
    "design-classes": designClasses,
    "plain-copy": plainCopy,
  },
};
