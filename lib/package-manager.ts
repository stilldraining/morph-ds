import * as React from "react";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";
export const packageManagers: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"];

/*
 * The package manager the reader chose: shared by every InstallCommand and CommandLine on the
 * page, and remembered between visits. The server and the first render say pnpm.
 */
const storageKey = "morph-ds:package-manager";
let chosen: PackageManager | null = null;
const listeners = new Set<() => void>();

const read = (): PackageManager => {
  if (chosen) return chosen;
  try {
    const saved = window.localStorage.getItem(storageKey);
    chosen = packageManagers.includes(saved as PackageManager) ? (saved as PackageManager) : "pnpm";
  } catch {
    chosen = "pnpm";
  }
  return chosen;
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Chooses the package manager for every install command on the page, and remembers it. */
export function choosePackageManager(next: PackageManager) {
  chosen = next;
  try {
    window.localStorage.setItem(storageKey, next);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** The package manager the reader chose; pnpm on the server and the first render. */
export function usePackageManager() {
  return React.useSyncExternalStore(subscribe, read, () => "pnpm" as const);
}
