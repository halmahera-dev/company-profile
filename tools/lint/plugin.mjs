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

export default {
  meta: { name: "halmahera" },
  rules: { "jsdoc-only": jsdocOnly },
};
