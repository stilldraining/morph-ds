// The system's TypeScript as the JavaScript a project without TypeScript gets. Only the
// TypeScript goes: each type, type import, "as" and "satisfies" is cut from the text where
// it stands, so everything else stays as it was written (the layout, and every comment but a
// doc comment on a type that goes). Babel finds the TypeScript, and checks the result against
// its own conversion, the one shadcn's CLI uses: the two must be the same program, or this
// stops. Syntax with no plain-JavaScript text to keep (enums, namespaces, class modifiers)
// stops it too, until the system uses it and this learns it.
import { transformSync } from "@babel/core";
import { parse } from "@babel/parser";
import stripTypes from "@babel/plugin-transform-typescript";

/** A file's name in a JavaScript project: button.tsx is button.jsx, cn.ts is cn.js. */
export const javascriptPath = (path) => path.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js");

/**
 * A registry file's JavaScript copy, { path, content }: a code file as .jsx or .js, a guide
 * with its TypeScript examples (```tsx, ```ts) converted and marked jsx or js. None for a
 * file with no TypeScript in it.
 */
export function javascriptCopy({ path, content }) {
  if (/\.tsx?$/.test(path)) return { path: javascriptPath(path), content: toJavaScript(content, path) };
  if (!/```tsx?\r?\n/.test(content)) return null;
  const examples = content.replace(/```(tsx?)(\r?\n)([\s\S]*?)```/g, (_, lang, eol, example) => {
    try {
      return "```" + (lang === "tsx" ? "jsx" : "js") + eol + toJavaScript(example, `example.${lang}`) + "```";
    } catch (error) {
      throw new Error(`${path}, an example: ${error.message}`);
    }
  });
  return { path, content: examples };
}

/** Node fields that hold no code. */
const notCode = new Set(["loc", "start", "end", "extra", "range", "leadingComments", "trailingComments", "innerComments"]);

/** A .ts or .tsx file as JavaScript, in its own line endings. Only a .tsx file may hold JSX, as in TypeScript. */
export function toJavaScript(text, path) {
  const crlf = text.includes("\r\n");
  const javascript = convert(text.replace(/\r\n/g, "\n"), path);
  return crlf ? javascript.replace(/\n/g, "\r\n") : javascript;
}

function convert(source, path) {
  const jsx = path.endsWith(".tsx");
  const ast = parse(source, { sourceType: "module", plugins: jsx ? ["typescript", "jsx"] : ["typescript"] });
  const where = (at) => `${path}:${source.slice(0, at).split("\n").length}`;
  const cuts = [];
  const cut = (start, end) => cuts.push({ start, end, lines: false });

  /**
   * A statement that is only types goes with its whole lines, and with the comments right
   * above it that are about it alone: its doc comment (a /**), and line comments when it
   * ends its paragraph (with code after it in the paragraph, they head that code). Plain
   * block comments head sections or files, so they stay.
   */
  function cutStatement(node) {
    let start = node.start;
    const endsParagraph = /^[^\n]*(?:$|\n[ \t]*(?:\n|$))/.test(source.slice(node.end));
    for (const comment of [...(node.leadingComments ?? [])].reverse()) {
      if (!/^[ \t]*\n?[ \t]*$/.test(source.slice(comment.end, start))) break;
      const doc = comment.type === "CommentBlock" && comment.value.startsWith("*");
      if (!doc && !(comment.type === "CommentLine" && endsParagraph)) break;
      start = comment.start;
    }
    cuts.push({ start, end: node.end, lines: true });
  }

  /** The type imports from a mixed list: each run of them with the commas after it, or before it when the run ends the list. */
  function cutTypeSpecifiers(node) {
    const named = node.specifiers.filter((s) => s.type === "ImportSpecifier");
    const isType = named.map((s) => s.importKind === "type");
    // `import React, { type X } from "react"`: no names left, so the braces go too.
    if (isType.every(Boolean)) return cut(node.specifiers[0].end, source.indexOf("}", named.at(-1).end) + 1);
    for (let i = 0; i < named.length; i++) {
      if (!isType[i]) continue;
      let last = i;
      while (isType[last + 1]) last++;
      if (last < named.length - 1) cut(named[i].start, named[last + 1].start);
      else cut(named[i - 1].end, named[last].end);
      i = last;
    }
  }

  /** ": Type" after a name or a parameter list; an optional parameter's "?" goes with it. */
  function cutAnnotation(owner, annotation) {
    if (source[annotation.start] !== ":") throw new Error(`${where(annotation.start)}: a type annotation that doesn't start with ":"`);
    const from = owner.type === "Identifier" && owner.optional ? owner.start + owner.name.length : annotation.start;
    cut(from, annotation.end);
  }

  function walk(node) {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node.type !== "string") return;
    for (const flag of ["declare", "abstract", "accessibility", "override", "readonly", "definite"]) {
      if (node[flag]) throw new Error(`${where(node.start)}: "${flag}" isn't converted yet`);
    }
    switch (node.type) {
      case "TSTypeAliasDeclaration":
      case "TSInterfaceDeclaration":
        return cutStatement(node);
      case "ExportNamedDeclaration":
        if (node.exportKind === "type") return cutStatement(node);
        if (node.specifiers.some((s) => s.exportKind === "type")) throw new Error(`${where(node.start)}: "export { type … }" isn't converted yet`);
        break;
      case "ImportDeclaration":
        if (node.importKind === "type" || (node.specifiers.length && node.specifiers.every((s) => s.importKind === "type"))) return cutStatement(node);
        if (node.specifiers.some((s) => s.importKind === "type")) cutTypeSpecifiers(node);
        return;
      case "TSAsExpression":
      case "TSSatisfiesExpression": {
        // From the keyword on: " as const", " satisfies Spec". The expression before it may close a parenthesis that stays.
        const keyword = node.type === "TSAsExpression" ? "as" : "satisfies";
        const gap = source.slice(node.expression.end, node.typeAnnotation.start);
        const index = gap.lastIndexOf(keyword);
        if (index < 0) throw new Error(`${where(node.start)}: no "${keyword}" before the type`);
        cut(node.expression.end + gap.slice(0, index).search(/\s*$/), node.end);
        // `(props as Props)["x"]`: parentheses there only for the "as" go too, when a name or a member is all that's left.
        const close = source.indexOf(")", node.end);
        const bare = /^(Identifier|ThisExpression|MemberExpression)$/.test(node.expression.type) && !node.expression.extra?.parenthesized;
        if (node.extra?.parenthesized && bare && source[node.extra.parenStart] === "(" && !source.slice(node.end, close).trim()) {
          cut(node.extra.parenStart, node.extra.parenStart + 1);
          cut(close, close + 1);
        }
        return walk(node.expression);
      }
    }
    // Any other TypeScript where code goes (an enum, a namespace, "x!") has no plain-JavaScript text to keep.
    if (node.type.startsWith("TS")) throw new Error(`${where(node.start)}: ${node.type} isn't converted yet`);
    for (const [key, value] of Object.entries(node)) {
      if (notCode.has(key) || !value || typeof value !== "object") continue;
      // Types hang off code in these fields: cut, never walked into.
      if ((key === "typeAnnotation" || key === "returnType") && value.type === "TSTypeAnnotation") cutAnnotation(node, value);
      else if ((key === "typeParameters" || key === "typeArguments") && /^TSTypeParameter(Declaration|Instantiation)$/.test(value.type))
        cut(value.start, value.end);
      else walk(value);
    }
    if (node.optional && node.type === "Identifier" && !node.typeAnnotation) cut(node.start + node.name.length, node.start + node.name.length + 1);
  }
  walk(ast.program.body);

  // Cut from the end back, so each cut's place in the text still holds.
  let out = source;
  for (const { start, end, lines } of cuts.sort((a, b) => b.start - a.start)) {
    if (!lines) {
      out = out.slice(0, start) + out.slice(end);
      continue;
    }
    // A whole statement: its lines, and a line comment after it on its last line.
    const lineStart = out.lastIndexOf("\n", start - 1) + 1;
    const lineEnd = out.indexOf("\n", end) === -1 ? out.length : out.indexOf("\n", end);
    if (out.slice(lineStart, start).trim() || !/^\s*(\/\/.*)?$/.test(out.slice(end, lineEnd)))
      throw new Error(`${where(start)}: a type shares its line with code`);
    let next = Math.min(lineEnd + 1, out.length);
    // One blank line between what's left on either side, not two.
    if ((lineStart === 0 || out.slice(0, lineStart).endsWith("\n\n")) && out.startsWith("\n", next)) next++;
    out = out.slice(0, lineStart) + out.slice(next);
  }

  // The check: Babel's own conversion of the TypeScript, and this read as plain JavaScript, must be one program.
  const program = (code, typescript) =>
    transformSync(code, {
      configFile: false,
      babelrc: false,
      comments: false,
      compact: true,
      parserOpts: { sourceType: "module", plugins: jsx && !typescript ? ["jsx"] : [] },
      plugins: typescript ? [[stripTypes, { isTSX: jsx, allExtensions: true }]] : [],
    }).code;
  let actual;
  try {
    actual = program(out, false);
  } catch (error) {
    throw new Error(`${path}: the JavaScript doesn't parse as JavaScript: ${error.message}`);
  }
  if (actual !== program(source, true)) throw new Error(`${path}: the JavaScript isn't the same program as Babel's own conversion`);
  return out;
}
