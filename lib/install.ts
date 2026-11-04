/**
 * How a component is installed, in one place: the pages, the guides, the library and
 * llms.txt all name this command, the system's own (cli/morph-ds.mjs, the morph-ds package).
 * Its registry is in shadcn's format and still works with shadcn's CLI, pinned here to the one
 * version `npm run registry:test` proves; move the pin here and in package.json together
 * (guides:check fails if they differ).
 */
export const shadcnVersion = "4.21.5";

/** The registry's namespace: what a project names it in components.json, and the prefix of every item. */
export const namespace = "@morph-ds";

/**
 * Each package manager's way to run the command without installing it. No version: the command
 * and the registry change together, so the newest command is the right one. Bun runs it on
 * Node, the runtime it is built and tested on.
 */
const runners = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx",
} as const;
export type PackageManager = keyof typeof runners;

/** The command that adds a component: `npx morph-ds add button`. */
export function installCommand(item: string, manager: PackageManager = "npm") {
  return `${runners[manager]} morph-ds add ${item}`;
}

/** The same command for every package manager, as a code block's tabs take them. */
export function installCommands(item: string): Record<PackageManager, string> {
  return {
    pnpm: installCommand(item, "pnpm"),
    npm: installCommand(item, "npm"),
    yarn: installCommand(item, "yarn"),
    bun: installCommand(item, "bun"),
  };
}
