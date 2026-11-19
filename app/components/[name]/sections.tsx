import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Code } from "@/components/ui/code";
import { CodeBlock } from "@/components/ui/code-block";
import { Fragment } from "react";

import { InstallCommand } from "@/components/ui/install-command";
import { Kbd } from "@/components/ui/kbd";
import { Step, Steps } from "@/components/ui/steps";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ComponentDocs } from "@/lib/docs";
import { installCommands } from "@/lib/install";
import data from "@/lib/generated/docs-data.json";

import { components, pages } from "../pages";
import { InstallSwitch } from "./install-switch";

/*
 * The page's sections below the preview. Their content comes from the code: props from the
 * component's own types, what it installs from registry.json, contrast measured from the
 * tokens (all in lib/generated/docs-data.json, built by npm run docs:build), and the rest
 * from the component's write-up.
 */
type Generated = (typeof data)[keyof typeof data];

const addPackages = (packages: string[]) => ({
  pnpm: `pnpm add ${packages.join(" ")}`,
  npm: `npm install ${packages.join(" ")}`,
  yarn: `yarn add ${packages.join(" ")}`,
  bun: `bun add ${packages.join(" ")}`,
});

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="@container mt-16 flex scroll-mt-6 flex-col gap-group">
      <h2 className="text-heading-md text-fg-default">{title}</h2>
      {children}
    </section>
  );
}

function Installation({ docs, slug, install }: { docs: ComponentDocs; slug: string; install: Generated["install"] }) {
  if (!install) return null;
  const others = install.files.filter((f) => f !== `components/ui/${slug}.tsx`);
  return (
    <Section id="installation" title="Installation">
      {/* The numbers hang in the margin, so the steps share the left edge of the
          heading above and the API table below. */}
      <Steps className="md:-ml-10">
        <Step
          title="Add it to your project"
          description={`Brings ${install.theme ? "the theme and " : ""}${others.length === 1 ? "the one small file" : `the ${others.length} small files`} it uses. Needs React 19 and Tailwind 4.`}
        >
          <InstallSwitch
            command={<InstallCommand commands={installCommands(slug)} />}
            manual={
              <div className="flex flex-col gap-related">
                <InstallCommand commands={addPackages(install.packages)} />
                <p className="max-w-reading text-body-sm text-fg-secondary">
                  Then copy these files into your project
                  {install.theme && (
                    <>
                      , and the theme&rsquo;s tokens into <Code>app/globals.css</Code>
                    </>
                  )}
                  . They&rsquo;re TypeScript; in a JavaScript project, use the command, which brings JavaScript copies.
                </p>
                {/* A row, not a sentence: lozenges on stacked lines would touch. */}
                <ul className="flex flex-wrap gap-1">
                  {[`components/ui/${slug}.tsx`, ...others].map((file) => (
                    <li key={file}>
                      <Code>{file}</Code>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </Step>
        {docs.usage && (
          <Step
            title="Use it in a screen"
            description="Import it at the top of the file, then place it where it goes. The code under the preview does both, set up the way the preview shows."
          >
            <CodeBlock code={docs.usage} title="page.tsx" />
          </Step>
        )}
      </Steps>
    </Section>
  );
}

/*
 * Every table on the page shares one column grid: 168px for what a row is about, then
 * 248 and 112, so columns start at the same place in API and Keyboard.
 * Checked against every component's props: the longest name fits.
 */
const firstColumn = <col className="w-42" />;

const unquote = (value: string) => value.replace(/^"(.*)"$/, "$1");

/** The values a type allows, when it's a list of them: a union of literals, or boolean. */
function valuesOf(type: string) {
  if (type === "boolean") return ["true", "false"];
  if (type.includes(" | ") && !type.includes("=>") && !type.includes("(")) return type.split(" | ").map(unquote);
  return null;
}

/**
 * A type, in lozenges. A list of values shows each value as its own lozenge, wrapping
 * between whole lozenges; any other type is one lozenge, which grows if it wraps.
 */
function TypeText({ type }: { type: string }) {
  const values = valuesOf(type);
  if (values)
    return (
      <span className="flex flex-wrap gap-1">
        {/* A space between lozenges: flex doesn't draw it, but screen readers read
            "primary secondary", not "primarysecondary". */}
        {values.map((value, i) => (
          <Fragment key={value}>
            {i > 0 && " "}
            <Code tone="brand">{value}</Code>
          </Fragment>
        ))}
      </span>
    );
  return <Code tone="brand">{type}</Code>;
}

type Prop = NonNullable<Generated["api"]>[number];
/** A required prop can't have a default, so it says Required in the default's place. */
function DefaultText({ row }: { row: Prop }) {
  if (row.required) return <span className="text-label-sm text-fg-default">Required</span>;
  if (row.default)
    return (
      <span className="flex">
        <Code tone="secondary">{unquote(row.default)}</Code>
      </span>
    );
  return <span className="text-code-sm text-fg-tertiary">–</span>;
}

function Api({ docs, api }: { docs: ComponentDocs; api: Generated["api"] }) {
  if (!api?.length) return null;
  return (
    <Section id="api" title="API">
      {docs.apiNote && <p className="max-w-reading text-body-sm text-fg-secondary">{docs.apiNote}</p>}
      {/* Until the section is 896px wide its rows stack in the same frame, so nothing
          scrolls sideways and the description column never drops below 368px. */}
      <Table stack="4xl" className="table-fixed">
        <TableCaption hidden>{docs.name} props</TableCaption>
        <colgroup>
          {firstColumn}
          <col className="w-62" />
          <col className="w-28" />
          <col />
        </colgroup>
        <TableHeader>
          <TableRow>
            <TableHead>Prop</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Default</TableHead>
            <TableHead>What it does</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {api.map((row) => (
            <TableRow key={row.name}>
              <TableHead>
                <code className="text-code-md font-medium text-fg-default">{row.name}</code>
              </TableHead>
              <TableCell>
                <TypeText type={row.type} />
                {/* A type that doesn't explain itself shows what to pass. */}
                {row.example && <code className="block text-code-sm text-fg-tertiary">{row.example}</code>}
              </TableCell>
              {/* Stacked, a prop with no default leaves the dash out. */}
              <TableCell stacked={row.required || row.default ? "label" : "hide"}>
                <DefaultText row={row} />
              </TableCell>
              <TableCell stacked="text" className="text-pretty text-fg-secondary">
                {row.does}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Section>
  );
}

function Keyboard({ docs }: { docs: ComponentDocs }) {
  if (!docs.keyboard.length) return null;
  return (
    <Section id="keyboard" title="Keyboard">
      <Table stack="4xl" className="table-fixed">
        <TableCaption hidden>{docs.name} keyboard</TableCaption>
        <colgroup>
          {firstColumn}
          <col />
        </colgroup>
        <TableHeader>
          <TableRow>
            <TableHead>Keys</TableHead>
            <TableHead>What happens</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {docs.keyboard.map((k) => (
            <TableRow key={k.keys.join("+")}>
              <TableHead>
                <Kbd keys={k.keys} />
              </TableHead>
              <TableCell stacked="text" className="text-pretty text-fg-secondary">
                {k.does}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Section>
  );
}

function Related({ docs }: { docs: ComponentDocs }) {
  if (!docs.related.length) return null;
  return (
    <Section id="related" title="Related">
      <div className="grid grid-fill-sm gap-related">
        {docs.related.map((r) => {
          const c = components.find((x) => x.name === r.name);
          const href = c ? (c.slug in pages ? `/components/${c.slug}` : `/library.html#${c.library}`) : undefined;
          return href ? (
            <Card key={r.name} href={href}>
              <CardTitle as="h3">{r.name}</CardTitle>
              <CardDescription>{r.when}.</CardDescription>
            </Card>
          ) : (
            <Card key={r.name}>
              <CardTitle as="h3">{r.name}</CardTitle>
              <CardDescription>{r.when}.</CardDescription>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

export function Sections({ docs, slug }: { docs: ComponentDocs; slug: string }) {
  const generated = (data as Record<string, Generated>)[slug];
  return (
    <>
      <Installation docs={docs} slug={slug} install={generated?.install ?? null} />
      <Api docs={docs} api={generated?.api ?? null} />
      <Keyboard docs={docs} />
      <Related docs={docs} />
    </>
  );
}
