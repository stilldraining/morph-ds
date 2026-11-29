import { BookOpen, Contrast, FileText, Hand, Keyboard, ListChecks, PanelsTopLeft, Plug, Waves } from "lucide-react";
import { Fragment } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Code } from "@/components/ui/code";
import { CodeBlock } from "@/components/ui/code-block";
import { InstallCommand } from "@/components/ui/install-command";
import { Step, Steps } from "@/components/ui/steps";
import { installCommands } from "@/lib/install";
import { Icon } from "@/components/ui/icon";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/cn";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { DocsAiHandoff } from "../ai-handoff";
import { checkedIn, explainedIn, markdownHrefOf, type DocBlock, type DocCard, type DocIcon, type DocPage } from "./content";
import { toMarkdown } from "./markdown";

/*
 * A docs page, from its data (content.ts), in the component pages' frame: the same breadcrumb
 * row with the sidebar's toggle hanging in the margin, the same title and summary, the same
 * hand-off to an AI, and sections spaced as theirs are. Only the system's components draw it;
 * the prose between them is plain text in the type roles.
 */

/** The text's two marks: `code` as the Code lozenge, **strong** in the default colour. */
function Marked({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("`") ? (
      <Code key={i}>{part.slice(1, -1)}</Code>
    ) : part.startsWith("**") ? (
      <strong key={i} className="font-medium text-fg-default">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** The check's words as a sentence: its first letter raised and a full stop, the words its own. */
const sentence = (s: string) => `${s[0].toUpperCase()}${s.slice(1)}${/[.!?]$/.test(s) ? "" : "."}`;

const icons: Record<DocIcon, typeof Contrast> = {
  contrast: Contrast,
  keyboard: Keyboard,
  touch: Hand,
  motion: Waves,
  containers: PanelsTopLeft,
  note: FileText,
  guide: BookOpen,
  check: ListChecks,
  mcp: Plug,
};

/** A card's inside: its icon, if it has one, then its title and line. */
function CardBody({ card }: { card: DocCard }) {
  return (
    <>
      {card.icon && (
        // The accent marks what the card is about; the title says it.
        <span className="mb-2 flex text-fg-brand">
          <Icon icon={icons[card.icon]} size="md" />
        </span>
      )}
      <CardTitle as="h3">{card.title}</CardTitle>
      <CardDescription>{card.description}</CardDescription>
    </>
  );
}

function Block({ block }: { block: DocBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="max-w-reading text-body-md text-pretty text-fg-secondary">
          <Marked text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="flex max-w-reading list-disc flex-col gap-related pl-5 text-body-md text-pretty text-fg-secondary">
          {block.items.map((item) => (
            <li key={item}>
              <Marked text={item} />
            </li>
          ))}
        </ul>
      );
    case "table": {
      const [first, ...columns] = block.table.columns;
      return (
        // Narrower than a form's width, the rows stack: each row's name, then its values, labelled.
        // The first column is the component pages' 168px, so tables start their values at the same place;
        // a page whose names are long commands widens all its tables' alike (content.ts, DocTable).
        <Table stack="form" className="table-fixed">
          <TableCaption hidden>{block.table.caption}</TableCaption>
          <colgroup>
            <col className={block.table.names === "wide" ? "w-48" : "w-42"} />
            {columns.map((c) => (
              <col key={c} />
            ))}
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead>{first}</TableHead>
              {columns.map((c) => (
                <TableHead key={c}>{c}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {block.table.rows.map(([name, ...values]) => (
              <TableRow key={name}>
                <TableHead>
                  <Marked text={name} />
                </TableHead>
                {values.map((v, i) => (
                  <TableCell key={columns[i]} stacked="label" className="text-fg-secondary">
                    <Marked text={v} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    }
    case "cards":
      return (
        // Rows set by how many cards there are, so none is left alone beside a full row (filling
        // by width would fold five to four, then one). Five: five to a row at 1024px, three then
        // two, two, then one. Four: four at 1024px, then two by two, then one. Three: one row
        // from 576px, then stacked.
        <div
          className={
            block.cards.length === 3
              ? "grid grid-cols-1 gap-related @xl:grid-cols-3"
              : block.cards.length === 4
                ? "grid grid-cols-1 gap-related @md:grid-cols-2 @5xl:grid-cols-4"
                : "grid grid-cols-1 gap-related @md:grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-5"
          }
        >
          {block.cards.map((c) =>
            c.href ? (
              <Card key={c.title} href={c.href}>
                <CardBody card={c} />
              </Card>
            ) : (
              <Card key={c.title}>
                <CardBody card={c} />
              </Card>
            ),
          )}
        </div>
      );
    case "stats":
      return (
        // Results to compare: side by side from 576px, each count large, the best in the accent.
        // A list, named by its caption, so a screen reader hears what the counts are of.
        <ul aria-label={block.caption} className="grid grid-cols-1 gap-related @xl:grid-cols-3">
          {block.stats.map((s) => (
            <li key={s.label} className="flex">
              <Card className="flex-1">
                <p className={cn("text-title-md tabular-nums", s.best ? "text-fg-brand" : "text-fg-default")}>
                  {s.right}
                  <span className="text-heading-sm text-fg-secondary"> of {s.total}</span>
                </p>
                <CardDescription>{s.label}</CardDescription>
              </Card>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        // As on the component pages' Installation: the numbers hang in the margin, so the steps
        // share the left edge of the heading above and of what follows.
        <Steps className="md:-ml-10">
          {block.steps.map((s) => (
            <Step key={s.title} title={s.title} description={s.description}>
              {s.body && <Block block={s.body} />}
            </Step>
          ))}
        </Steps>
      );
    case "groups":
      return (
        // Side by side where there's room: each set in its own Card, its items a row of lozenges.
        <div className="grid grid-cols-1 gap-related @xl:grid-cols-2">
          {block.groups.map((g) => (
            <Card key={g.title} className="gap-related">
              <CardTitle as="h3">{g.title}</CardTitle>
              <ul className="flex flex-wrap gap-1">
                {g.items.map((item) => (
                  <li key={item}>
                    <Code>{item}</Code>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      );
    case "rules":
      return (
        // A table a section, a row a rule, in two even columns: the rule (its number in the
        // accent and title, why it holds, where it's checked) and the line that breaks it with
        // what the check says. Narrower than a form, the rows stack, each value under its label.
        <Table stack="form" className="table-fixed">
          <TableCaption hidden>{`Rules ${block.rules.map((r) => r.rule).join(", ")}`}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Rule</TableHead>
              <TableHead>Breaks it</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {block.rules.map((r) => (
              <TableRow key={r.rule} id={`rule-${r.rule}`} className="scroll-mt-6">
                <TableHead>
                  <span className="text-fg-brand tabular-nums">{r.rule}</span> {r.title}
                  <p data-why className="mt-1 text-body-sm text-fg-secondary">
                    {r.reason}
                  </p>
                  <p className="mt-1 text-body-sm text-fg-tertiary">
                    <span data-where>{checkedIn(r.checked)}</span>
                    {r.guide && (
                      <>
                        {". "}
                        <span data-guide>{explainedIn(r.guide)}</span>
                      </>
                    )}
                  </p>
                </TableHead>
                <TableCell stacked="label">
                  <div className="flex flex-col gap-1">
                    <div data-breaks>
                      <Code>{r.example}</Code>
                    </div>
                    <p data-says className="text-body-sm text-fg-secondary">
                      {sentence(r.fix)}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    case "command":
      return <InstallCommand commands={installCommands(block.item)} copiedNote="Paste it into your project's terminal." />;
    case "code":
      return <CodeBlock code={block.code} lang={block.lang} title={block.title} />;
    case "files":
      return (
        // A row, not a sentence: lozenges on stacked lines would touch.
        <ul className="flex flex-wrap gap-1">
          {block.items.map((f) => (
            <li key={f}>
              <Code>{f}</Code>
            </li>
          ))}
        </ul>
      );
    case "links":
      return (
        <div className="grid grid-fill-sm gap-related">
          {block.links.map((l) =>
            l.href ? (
              <Card key={l.title} href={l.href}>
                <CardTitle as="h3">{l.title}</CardTitle>
                <CardDescription>{l.description}</CardDescription>
              </Card>
            ) : (
              <Card key={l.title}>
                <CardTitle as="h3">{l.title}</CardTitle>
                <CardDescription>{l.description}</CardDescription>
              </Card>
            ),
          )}
        </div>
      );
  }
}

export function DocPageView({ page }: { page: DocPage }) {
  return (
    // The component page's frame: see app/(docs)/components/[name]/page.tsx for why each edge is where it is.
    <article className="mx-auto flex w-full max-w-page flex-col px-gutter pt-6 pb-24 md:px-16">
      <div className="relative flex h-8 items-center gap-related">
        <span className="order-last ml-auto inline-flex md:absolute md:top-0 md:right-full md:order-none md:mr-2 md:ml-0">
          <SidebarTrigger />
        </span>
        <div className="@container min-w-0 flex-1">
          <Breadcrumb items={[{ label: "Docs" }, { label: page.title }]} />
        </div>
      </div>
      {/* The hand-off to an AI sits at the title's end, where the component pages put it at
          their install row's: there's no install row here. Narrow, it wraps below the summary. */}
      <header className="mt-12 flex flex-wrap items-start justify-between gap-x-section gap-y-group">
        <div className="flex flex-col gap-related">
          <h1 className="text-title-md text-fg-default">{page.title}</h1>
          <p className="max-w-reading text-body-md text-fg-secondary">{page.summary}</p>
        </div>
        <DocsAiHandoff title={page.title} markdown={toMarkdown(page)} href={markdownHrefOf(page)} />
      </header>
      {page.sections.map((s) => (
        <section key={s.id} id={s.id} className="@container mt-16 flex scroll-mt-6 flex-col gap-group">
          <h2 className="text-heading-md text-fg-default">{s.title}</h2>
          {s.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </section>
      ))}
    </article>
  );
}
