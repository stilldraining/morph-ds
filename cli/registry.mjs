// Where morph-ds reads the system from, for add, info and the MCP alike: the registry named by
// --registry, MORPH_DS_REGISTRY or the project's components.json ("registries": { "@morph-ds": ... }),
// else the one this package carries (registry/, copied from public/r and public/recipes by
// npm run registry:build), so the command and the components it adds are always one version.
// A registry is a template, ".../r/{name}.json": a web address or, for the one carried here, a
// folder. Beside its items it serves catalog.json, the catalogue, whose recipe guides are paths
// relative to it.
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const namespace = "@morph-ds";

/** The registry this package carries, as a template; null in a checkout where it hasn't been built. */
const carriedDir = fileURLToPath(new URL("./registry/r/", import.meta.url));
export const carried = existsSync(`${carriedDir}registry.json`) ? `${carriedDir}{name}.json` : null;

/** A problem reading the registry, said plainly; the command shows it and stops. */
export class RegistryError extends Error {}

/** The registry in force, and what named it. */
export function registryOf({ option, components }) {
  const entry = components?.registries?.[namespace];
  // components.json names a registry by its URL, or as { "url": ... } with headers.
  const named = typeof entry === "string" ? entry : entry?.url;
  if (option) return { template: option, from: "--registry" };
  if (process.env.MORPH_DS_REGISTRY) return { template: process.env.MORPH_DS_REGISTRY, from: "MORPH_DS_REGISTRY" };
  if (named) return { template: named, from: "components.json" };
  if (carried) return { template: carried, from: "morph-ds" };
  return null;
}

const remote = (template) => /^https?:\/\//.test(template);

/** Where one item (or the catalogue, "catalog") is. */
export function locationOf(template, name) {
  return template.includes("{name}") ? template.replace("{name}", name) : `${template.replace(/[\\/]$/, "")}/${name}.json`;
}

/** A file the registry serves beside its items, by a path relative to them ("../recipes/app-shell.md"). */
export function besideItems(template, path) {
  const item = locationOf(template, "x");
  return remote(template) ? new URL(path, item).href : resolve(dirname(item), path);
}

/** The text at a registry location, or null when there's nothing there. */
export async function readText(location) {
  if (!remote(location)) return existsSync(location) ? readFileSync(location, "utf8") : null;
  let res;
  try {
    res = await fetch(location);
  } catch (error) {
    throw new RegistryError(`Couldn't reach the registry at ${location}: ${error.message}`);
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new RegistryError(`The registry answered ${res.status} for ${location}.`);
  return res.text();
}

/** One item of the registry as JSON, or null when it has no such item. */
export async function readItem(template, name) {
  const location = locationOf(template, name);
  const text = await readText(location);
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new RegistryError(`The registry's answer for ${location} isn't JSON. Is the registry URL right?`);
  }
}
