// An AI test's answer, parsed for its checks: its imports and every JSX element with its
// props and text. Shared by the scorers for pasted replies (score-evals.mjs) and for agents
// working in a project (eval-agents.mjs).
import ts from "typescript";

/** The parsed answer the checks read: a.el(tag, test?), a.all(tag, test?), a.imports, a.code. */
export function analyse(code) {
  const source = ts.createSourceFile("answer.tsx", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports = [];
  const els = [];
  // String constants, so className={field} reads as the classes field holds.
  const strings = {};
  const collect = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && (ts.isStringLiteral(node.initializer) || ts.isNoSubstitutionTemplateLiteral(node.initializer))) {
      strings[node.name.text] = node.initializer.text;
    }
    ts.forEachChild(node, collect);
  };
  collect(source);
  const resolve = (text) => strings[/^\{\s*(\w+)\s*\}$/.exec(text)?.[1]] ?? text;
  const textOf = (node) => {
    const parts = [];
    const walk = (n) => {
      if (ts.isJsxText(n)) parts.push(n.text);
      else if (ts.isJsxExpression(n) && n.expression && ts.isStringLiteral(n.expression)) parts.push(n.expression.text);
      ts.forEachChild(n, walk);
    };
    walk(node);
    return parts.join(" ").replace(/\s+/g, " ").trim();
  };
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const names = [];
      const clause = node.importClause;
      if (clause?.name) names.push(clause.name.text);
      if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) for (const e of clause.namedBindings.elements) names.push(e.name.text);
      imports.push({ spec: node.moduleSpecifier.text, names });
    }
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const open = ts.isJsxElement(node) ? node.openingElement : node;
      const attrs = {};
      for (const p of open.attributes.properties) {
        if (!ts.isJsxAttribute(p)) continue;
        const init = p.initializer;
        attrs[p.name.getText(source)] = !init ? "true" : ts.isStringLiteral(init) ? init.text : resolve(init.getText(source));
      }
      els.push({ tag: open.tagName.getText(source), attr: (name) => attrs[name], text: textOf(node), src: node.getText(source) });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  const pick = (tag, test = () => true) => (e) => (!tag || e.tag === tag) && test(e);
  return { code, imports, els, el: (tag, test) => els.find(pick(tag, test)), all: (tag, test) => els.filter(pick(tag, test)) };
}

/** Runs one check on an answer: a check that throws counts as failed. */
export function safe(fn, a) {
  try {
    return Boolean(fn(a));
  } catch {
    return false;
  }
}
