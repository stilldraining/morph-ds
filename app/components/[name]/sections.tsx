import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Code, CodeBlock } from "@/components/ui/code-block";
import { Fragment } from "react";

import { Kbd } from "@/components/ui/kbd";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/cn";
import type { ComponentDocs } from "@/lib/docs";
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

const shadcn = (slug: string) => ({
  pnpm: `pnpm dlx shadcn@latest add @ai-native/${slug}`,
  npm: `npx shadcn@latest add @ai-native/${slug}`,
  yarn: `yarn dlx shadcn@latest add @ai-native/${slug}`,
  bun: `bunx --bun shadcn@latest add @ai-native/${slug}`,
});
const addPackages = (packages: string[]) => ({
  pnpm: `pnpm add ${packages.join(" ")}`,
  npm: `npm install ${packages.join(" ")}`,
  yarn: `yarn add ${packages.join(" ")}`,
  bun: `bun add ${packages.join(" ")}`,
});

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="@container mt-16 flex scroll-mt-6 flex-col gap-group"
    >
      <h2 className="text-heading-md text-fg-default">{title}</h2>
      {children}
    </section>
  );
}

/**
 * A numbered step: the number in a quiet circle, its title (with its lead line held close),
 * then what to do, a group's gap below, so the title heads everything in the step. On
 * phones and narrow tablets the number sits above the title, so the whole step shares the
 * page's left edge; from md it sits beside the title, hanging in the margin (see the list).
 */
function Step({
  n,
  title,
  lead,
  children,
}: {
  n: number;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-1 gap-y-group md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-4">
      <div className="flex flex-col gap-related md:contents">
        {/* As tall as the title's line, so beside it the two centre on each other. */}
        <span
          aria-hidden="true"
          className="grid size-6 place-items-center rounded-full bg-lift-hover text-label-sm text-fg-secondary md:col-start-1 md:row-start-1"
        >
          {n}
        </span>
        <div className="flex flex-col gap-1 md:col-start-2 md:row-start-1">
          <h3 className="text-label-lg text-fg-default">{title}</h3>
          {lead && (
            <p className="max-w-reading text-body-sm text-fg-secondary">
              {lead}
            </p>
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-related md:col-start-2">
        {children}
      </div>
    </li>
  );
}

function Installation({
  docs,
  slug,
  install,
}: {
  docs: ComponentDocs;
  slug: string;
  install: Generated["install"];
}) {
  if (!install) return null;
  const others = install.files.filter((f) => f !== `components/ui/${slug}.tsx`);
  return (
    <Section id="installation" title="Installation">
      {/* From md the numbers hang in the margin (24px and a 16px gap), so the steps share
          the left edge of the heading above and the API table below. Phones have no
          margin to spare, so there they stay inside. */}
      <ol className="flex flex-col gap-section md:-ml-10">
        <Step
          n={1}
          title="Add it to your project"
          lead={`Brings ${install.theme ? "the theme and " : ""}the ${others.length} small files it uses. Needs React 19 and Tailwind 4.`}
        >
          <InstallSwitch
            command={<CodeBlock commands={shadcn(slug)} />}
            manual={
              <div className="flex flex-col gap-related">
                <CodeBlock commands={addPackages(install.packages)} />
                <p className="max-w-reading text-body-sm text-fg-secondary">
                  Then copy{" "}
                  {[`components/ui/${slug}.tsx`, ...others].map((f, i, all) => (
                    <span key={f}>
                      <Code>{f}</Code>
                      {i < all.length - 2
                        ? ", "
                        : i === all.length - 2
                          ? " and "
                          : ""}
                    </span>
                  ))}
                  {install.theme && (
                    <>
                      {" "}
                      into your project, and the theme&rsquo;s tokens into{" "}
                      <Code>app/globals.css</Code>
                    </>
                  )}
                  .
                </p>
              </div>
            }
          />
        </Step>
        {docs.usage && (
          <Step
            n={2}
            title="Use it in a screen"
            lead="Import it at the top of the file, then place it where it goes. The code under the preview does both, set up the way the preview shows."
          >
            <CodeBlock code={docs.usage} title="page.tsx" />
          </Step>
        )}
      </ol>
    </Section>
  );
}

/*
 * Until its section is 896px wide (@4xl) a table becomes its rows stacked in the same
 * frame, so nothing scrolls sideways and the description column never drops below
 * 368px. The section decides, not the screen: the sidebar takes width too.
 */
function PhoneRows({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <ul
      aria-label={label}
      className="flex flex-col divide-y divide-line-subtle rounded-card border border-line-subtle @4xl:hidden"
    >
      {children}
    </ul>
  );
}
function PhoneRow({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col gap-1 px-4 py-3 text-body-sm text-fg-secondary">
      {children}
    </li>
  );
}

/**
 * A row's facts on phones: a label column, fixed so values start at the same point in
 * every row of a list, and each value on its label's baseline (a lozenge's text included).
 */
function Facts({
  facts,
  wide = false,
}: {
  facts: [string, React.ReactNode][];
  wide?: boolean;
}) {
  return (
    <dl
      className={cn(
        "mt-1 grid items-baseline gap-y-2",
        wide
          ? "grid-cols-[4.5rem_minmax(0,1fr)]"
          : "grid-cols-[3.5rem_minmax(0,1fr)]",
      )}
    >
      {facts.map(([term, value]) => (
        <Fragment key={term}>
          <dt className="text-label-sm text-fg-tertiary">{term}</dt>
          <dd className="flex min-w-0 flex-col">{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

/*
 * Every table on the page shares one column grid: 168px for what a row is about, then
 * 248 and 112, so columns start at the same place from API down to Accessibility.
 * Checked against every component's props: the longest name fits.
 */
const firstColumn = <col className="w-42" />;

/**
 * A value you can pass, in a lozenge: Kbd's shape (a quiet fill, 4px corners, 20px),
 * the value in code without its quotes. Options are violet; a default is secondary,
 * the one already chosen rather than one to pick.
 */
function Value({
  children,
  chosen = false,
}: {
  children: React.ReactNode;
  chosen?: boolean;
}) {
  return (
    <code
      className={cn(
        "inline-flex h-5 items-center rounded-inline bg-lift-hover px-1.5 text-code-sm whitespace-nowrap",
        chosen ? "text-fg-secondary" : "text-fg-brand",
      )}
    >
      {children}
    </code>
  );
}
const unquote = (value: string) => value.replace(/^"(.*)"$/, "$1");

/** The values a type allows, when it's a list of them: a union of literals, or boolean. */
function valuesOf(type: string) {
  if (type === "boolean") return ["true", "false"];
  if (type.includes(" | ") && !type.includes("=>") && !type.includes("("))
    return type.split(" | ").map(unquote);
  return null;
}

/**
 * A type. A list of values shows each as a lozenge, wrapping between whole lozenges.
 * Any other type (IconElement, string, a function) describes a kind of thing, so it
 * stays as code, breaking only at a space, never inside a name.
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
            <Value>{value}</Value>
          </Fragment>
        ))}
      </span>
    );
  return (
    <code className="text-code-sm text-fg-brand">
      {type.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="whitespace-nowrap">{word}</span>
        </Fragment>
      ))}
    </code>
  );
}

type Prop = NonNullable<Generated["api"]>[number];
/** A required prop can't have a default, so it says Required in the default's place. */
function DefaultText({ row }: { row: Prop }) {
  if (row.required)
    return <span className="text-label-sm text-fg-default">Required</span>;
  if (row.default)
    return (
      <span className="flex">
        <Value chosen>{unquote(row.default)}</Value>
      </span>
    );
  return <span className="text-code-sm text-fg-tertiary">–</span>;
}

function Api({ docs, api }: { docs: ComponentDocs; api: Generated["api"] }) {
  if (!api?.length) return null;
  return (
    <Section id="api" title="API">
      {docs.apiNote && (
        <p className="max-w-reading text-body-sm text-fg-secondary">
          {docs.apiNote}
        </p>
      )}
      <PhoneRows label={`${docs.name} props`}>
        {api.map((row) => {
          const facts: [string, React.ReactNode][] = [
            [
              "Type",
              <>
                <TypeText type={row.type} />
                {row.example && (
                  <code className="text-code-sm text-fg-tertiary">
                    {row.example}
                  </code>
                )}
              </>,
            ],
          ];
          if (row.required || row.default)
            facts.push(["Default", <DefaultText key="d" row={row} />]);
          return (
            <PhoneRow key={row.name}>
              {/* Three levels: the name leads, then the facts, then the prose. */}
              <code className="text-code-md font-medium text-fg-default">
                {row.name}
              </code>
              <Facts facts={facts} />
              <p className="mt-2 max-w-reading text-pretty">{row.does}</p>
            </PhoneRow>
          );
        })}
      </PhoneRows>
      <div className="@max-4xl:hidden">
        <Table className="table-fixed">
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
                  <code className="text-code-md font-medium text-fg-default">
                    {row.name}
                  </code>
                </TableHead>
                <TableCell>
                  <TypeText type={row.type} />
                  {/* A type that doesn't explain itself shows what to pass. */}
                  {row.example && (
                    <code className="block text-code-sm text-fg-tertiary">
                      {row.example}
                    </code>
                  )}
                </TableCell>
                <TableCell>
                  <DefaultText row={row} />
                </TableCell>
                <TableCell className="text-pretty text-fg-secondary">
                  {row.does}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Section>
  );
}

function Keyboard({ docs }: { docs: ComponentDocs }) {
  if (!docs.keyboard.length) return null;
  return (
    <Section id="keyboard" title="Keyboard">
      <PhoneRows label={`${docs.name} keyboard`}>
        {docs.keyboard.map((k) => (
          <PhoneRow key={k.keys.join("+")}>
            <span>
              <Kbd keys={k.keys} />
            </span>
            <span>{k.does}</span>
          </PhoneRow>
        ))}
      </PhoneRows>
      <div className="@max-4xl:hidden">
        <Table className="table-fixed">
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
                <TableCell className="text-pretty text-fg-secondary">
                  {k.does}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Section>
  );
}

type Contrast = NonNullable<Generated["contrast"]>[number];
/** The measured range, with a dot (and words for screen readers) saying whether it passes. */
function Measured({ c }: { c: Contrast }) {
  const ok = c.needs === null || c.min >= c.needs;
  return (
    <span className="inline-flex items-center gap-2 text-code-sm">
      {c.needs !== null && (
        <span
          aria-hidden="true"
          className={
            ok
              ? "size-1.5 rounded-full bg-positive"
              : "size-1.5 rounded-full bg-danger"
          }
        />
      )}
      {c.min === c.max
        ? c.min.toFixed(2)
        : `${c.min.toFixed(2)} – ${c.max.toFixed(2)}`}
      {c.needs !== null && (
        <span className="sr-only">{ok ? ", passes" : ", fails"}</span>
      )}
    </span>
  );
}
const needsText = (c: Contrast) =>
  c.needs === null ? "none" : `${c.needs} : 1`;

function Accessibility({
  docs,
  contrast,
}: {
  docs: ComponentDocs;
  contrast: Generated["contrast"];
}) {
  return (
    <Section id="accessibility" title="Accessibility">
      <ul className="flex max-w-reading list-disc flex-col gap-related pl-5 text-body-md text-fg-secondary marker:text-fg-tertiary">
        {docs.accessibility.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {contrast && (
        <PhoneRows label={`${docs.name} contrast, measured on every surface`}>
          {contrast.map((c) => (
            <PhoneRow key={c.label}>
              <span className="text-fg-default">{c.label}</span>
              <Facts
                wide
                facts={[
                  [
                    "Needs",
                    <span key="n" className="text-code-sm">
                      {needsText(c)}
                    </span>,
                  ],
                  ["Measured", <Measured key="m" c={c} />],
                ]}
              />
            </PhoneRow>
          ))}
        </PhoneRows>
      )}
      {contrast && (
        <div className="@max-4xl:hidden">
          <Table className="table-fixed">
            <TableCaption hidden>
              {docs.name} contrast, measured on every surface
            </TableCaption>
            <colgroup>
              {firstColumn}
              <col className="w-62" />
              <col />
            </colgroup>
            <TableHeader>
              <TableRow>
                <TableHead>Contrast</TableHead>
                <TableHead>Needs</TableHead>
                <TableHead>Measured</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contrast.map((c) => (
                <TableRow key={c.label}>
                  <TableHead>{c.label}</TableHead>
                  <TableCell className="text-fg-secondary">
                    <span className="text-code-sm">{needsText(c)}</span>
                  </TableCell>
                  <TableCell className="text-fg-secondary">
                    <Measured c={c} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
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
          const href = c
            ? c.slug in pages
              ? `/components/${c.slug}`
              : `/library.html#${c.library}`
            : undefined;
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

export function Sections({
  docs,
  slug,
}: {
  docs: ComponentDocs;
  slug: string;
}) {
  const generated = (data as Record<string, Generated>)[slug];
  return (
    <>
      <Installation
        docs={docs}
        slug={slug}
        install={generated?.install ?? null}
      />
      <Api docs={docs} api={generated?.api ?? null} />
      <Keyboard docs={docs} />
      <Accessibility docs={docs} contrast={generated?.contrast ?? null} />
      <Related docs={docs} />
    </>
  );
}
