"use client";

import * as React from "react";
import {
  Accessibility,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  RotateCcw,
  Scan,
  Snail,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotionConfig,
} from "motion/react";

import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/code-block-frame";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import { MotionRoot } from "@/components/ui/motion-root";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";
import type { ComponentDocs } from "@/lib/docs";
import { motionRole } from "@/lib/motion";

import { buttonPreview } from "../previews/button";
import type {
  ComponentPreview,
  DockControl,
  PreviewState,
  Token,
} from "../previews/types";
import { copiedToast } from "./page-actions";
import { setSlowMotion } from "./slow-motion";

/** Each component's preview, by its page's address. */
const previews: Record<string, ComponentPreview> = { button: buttonPreview };

type Docs = NonNullable<ComponentDocs["preview"]>;
type Tools = { slow: boolean; reduced: boolean; taps: boolean };
const off: Tools = { slow: false, reduced: false, taps: false };
const toolNames: Record<keyof Tools, string> = {
  slow: "Slow motion",
  reduced: "Reduced motion",
  taps: "Tap area",
};

/** The example as the Code block draws it: Shiki's structure, coloured by the same tokens, without shipping Shiki. */
const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function toHtml(lines: Token[][]) {
  const body = lines
    .map(
      (line) =>
        `<span class="line">${line.map(([text, kind]) => (kind === "plain" ? escape(text) : `<span style="color:var(--shiki-token-${kind})">${escape(text)}</span>`)).join("")}</span>`,
    )
    .join("\n");
  return `<pre class="shiki system" tabindex="0"><code>${body}</code></pre>`;
}
/*
 * The stage's tools: quiet 28px buttons, grey until pointed at, like the Code block's copy
 * button. Docs chrome, kept small so the component on the stage is the loudest thing.
 * On, a toggle takes the system's selected look.
 */
function ToolButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "relative inline-grid h-7 min-w-7 shrink-0 cursor-pointer place-items-center rounded-control text-fg-tertiary transition-state hover:bg-lift-hover hover:text-fg-default aria-expanded:bg-lift-hover aria-expanded:text-fg-default aria-pressed:bg-brand-subtle aria-pressed:text-fg-on-brand-subtle focus-ring touch-target",
        className,
      )}
    />
  );
}

/*
 * The code, attached under the stage as in round 5: a 128px peek on the raised surface
 * behind a fade, with "View code" in the middle. Opening grows it to full height on the
 * layout role while the fade goes on the fade role, then focus moves to the copy button.
 * With reduced motion it opens at once. The copy button works while it's folded too.
 */
function StageCode({ html, text }: { html: string; text: string }) {
  const reduce = useReducedMotionConfig();
  const [open, setOpen] = React.useState(false);
  const [box, animate] = useAnimate<HTMLDivElement>();
  const id = React.useId();

  React.useEffect(() => {
    // "View code" has gone; the copy button takes its focus.
    if (open)
      box.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [open, box]);

  const view = () => {
    const el = box.current;
    if (!el || reduce) return setOpen(true);
    const from = el.offsetHeight;
    setOpen(true);
    // Once the spring settles the height is free again, so a change of code resizes it.
    animate(el, { height: [from, el.scrollHeight] }, motionRole.layout).then(
      () => {
        el.style.height = "";
      },
    );
  };

  return (
    <div
      ref={box}
      id={id}
      className={cn(
        "relative overflow-hidden border-t border-line-subtle bg-surface-1",
        !open && "h-32",
      )}
    >
      <div
        className="code-body pr-12"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className="absolute top-2 right-3">
        <CopyButton
          text={text}
          onCopy={(copied) =>
            copiedToast(
              copied,
              "Code copied",
              "Paste it into the file where the button goes.",
            )
          }
        />
      </div>
      <AnimatePresence initial={false}>
        {!open && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={motionRole.fade}
            className="pointer-events-none absolute inset-0 grid place-items-center bg-linear-to-b from-surface-1/20 to-surface-1 to-78%"
          >
            {/* A solid plate, so code under the see-through Secondary fill never shows through. */}
            <span className="pointer-events-auto inline-flex rounded-control bg-surface-1">
              <Button
                size="sm"
                aria-expanded={false}
                aria-controls={id}
                onClick={view}
              >
                View code
              </Button>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const toText = (lines: Token[][]) =>
  lines.map((line) => line.map(([text]) => text).join("")).join("\n");

/**
 * The component on its stage: the dock changes it, pointing at a choice previews it, the
 * corner says what the last change means, the rail slows it, reduces its motion or shows
 * its tap areas, and the code below follows every choice.
 */
export function Stage({ slug, docs }: { slug: string; docs: Docs }) {
  const preview = previews[slug];
  const [chosen, setChosen] = React.useState<PreviewState>(docs.start);
  const [pointing, setPointing] = React.useState<PreviewState | null>(null);
  const [tools, setTools] = React.useState<Tools>(off);
  const option = (key: string, value: string) =>
    docs.controls
      .find((c) => c.key === key)
      ?.options.find((o) => o.value === value);
  const firstKey = docs.controls[0].key;
  const about = (key: string, value: string) => ({
    title: option(key, value)?.label ?? "",
    text: option(key, value)?.explain ?? "",
  });
  const [said, setSaid] = React.useState(() =>
    about(firstKey, docs.start[firstKey]),
  );
  const [corner, setCorner] = React.useState(said);
  const shown = pointing ?? chosen;

  // Slow motion is the whole page's clock: switch it off again when the page goes.
  React.useEffect(() => () => setSlowMotion(false), []);

  const choose = (key: string, value: string) => {
    if (preview.unavailable(chosen, key, value)) return;
    const next = preview.settle({ ...chosen, [key]: value });
    setChosen(next);
    setPointing(null);
    const note = about(key, value);
    setSaid(note);
    setCorner(note);
  };
  const point = (key: string, value: string) => {
    if (chosen[key] === value || preview.unavailable(chosen, key, value))
      return;
    setPointing(preview.settle({ ...chosen, [key]: value }));
    setCorner(about(key, value));
  };
  const leave = () => {
    setPointing(null);
    setCorner(said);
  };
  const toggle = (tool: keyof Tools) => {
    const next = { ...tools, [tool]: !tools[tool] };
    setTools(next);
    if (tool === "slow") setSlowMotion(next.slow);
    const note = next[tool]
      ? {
          title: toolNames[tool],
          text: docs.tools[tool],
        }
      : about(firstKey, chosen[firstKey]);
    setSaid(note);
    setCorner(note);
  };
  const reset = () => {
    setChosen(docs.start);
    setPointing(null);
    setTools(off);
    setSlowMotion(false);
    const note = about(firstKey, docs.start[firstKey]);
    setSaid(note);
    setCorner(note);
  };

  const code = preview.code(shown);
  return (
    <>
      <section
        id="preview"
        aria-label="Preview"
        className="mt-group overflow-hidden rounded-panel border border-line-subtle bg-surface-0"
      >
        <div className="relative grid h-96 place-items-center px-4 md:px-24">
          {/* The corner: what the last change means. */}
          <motion.div
            key={`${corner.title}|${corner.text}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={motionRole.fade}
            aria-live="polite"
            className="absolute top-4 left-5 flex max-w-inspector flex-col gap-0.5"
          >
            <span className="text-label-md text-fg-default">
              {corner.title}
            </span>
            <span className="text-body-sm text-fg-secondary">
              {corner.text}
            </span>
          </motion.div>

          {/* Reduced motion is the system's in-app setting, as MotionRoot gives it to an app. */}
          <MotionRoot reduce={tools.reduced}>
            {/* Tap areas are shown on the component only, not on the stage's own tools. */}
            <div className={cn("contents", tools.taps && "show-touch-targets")}>
              {preview.render(shown)}
            </div>
          </MotionRoot>

          {/* The tools: how it moves, and where it can be tapped. On phones they're the dock's last menu. */}
          <div
            role="toolbar"
            aria-label="Preview tools"
            aria-orientation="vertical"
            className="absolute top-1/2 right-3 flex -translate-y-1/2 flex-col gap-0.5 rounded-card border border-line-subtle bg-surface-1 p-0.5 max-md:hidden"
          >
            <Tooltip content="Slow motion" side="left">
              <ToolButton
                aria-label="Slow motion"
                aria-pressed={tools.slow}
                onClick={() => toggle("slow")}
              >
                <Icon icon={<Snail />} size="sm" />
              </ToolButton>
            </Tooltip>
            <Tooltip content="Reduced motion" side="left">
              <ToolButton
                aria-label="Reduced motion"
                aria-pressed={tools.reduced}
                onClick={() => toggle("reduced")}
              >
                <Icon icon={<Accessibility />} size="sm" />
              </ToolButton>
            </Tooltip>
            <Tooltip content="Tap area" side="left">
              <ToolButton
                aria-label="Tap area"
                aria-pressed={tools.taps}
                onClick={() => toggle("taps")}
              >
                <Icon icon={<Scan />} size="sm" />
              </ToolButton>
            </Tooltip>
            <span
              aria-hidden="true"
              className="mx-1 my-0.5 border-t border-line-subtle"
            />
            <Tooltip content="Reset" side="left">
              <ToolButton aria-label="Reset" onClick={reset}>
                <Icon icon={<RotateCcw />} size="sm" />
              </ToolButton>
            </Tooltip>
          </div>

          {/* The dock: every choice one click away. On phones, one menu per control. */}
          <div className="absolute inset-x-4 bottom-4 flex justify-center">
            <div
              role="toolbar"
              aria-label={`Configure the ${slug}`}
              className="flex max-w-full items-center gap-1 rounded-card border border-line-subtle bg-surface-1 p-1 shadow-level-2 max-md:hidden"
            >
              {preview.dock.map((control, i) => (
                <React.Fragment key={control.key}>
                  {i > 0 && <DockDivider />}
                  <DockItem
                    control={control}
                    docs={docs}
                    chosen={chosen}
                    preview={preview}
                    choose={choose}
                    point={point}
                    leave={leave}
                  />
                </React.Fragment>
              ))}
            </div>
            <div
              role="toolbar"
              aria-label={`Configure the ${slug}`}
              className="flex items-center gap-1 rounded-card border border-line-subtle bg-surface-1 p-1 shadow-level-2 md:hidden"
            >
              {preview.dock.map((control, i) => (
                <React.Fragment key={control.key}>
                  {i > 0 && <DockDivider tight />}
                  <DockMenu
                    control={control}
                    docs={docs}
                    chosen={chosen}
                    preview={preview}
                    choose={choose}
                  />
                </React.Fragment>
              ))}
              <DockDivider tight />
              <ToolsMenu tools={tools} toggle={toggle} reset={reset} />
            </div>
          </div>
        </div>
        <StageCode html={toHtml(code)} text={toText(code)} />
      </section>
    </>
  );
}

/** Between the dock's controls. The phone dock's are tighter, so its row fits a phone. */
function DockDivider({ tight = false }: { tight?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "h-5 shrink-0 border-l border-line-subtle",
        tight ? "mx-0.5" : "mx-1",
      )}
    />
  );
}

/**
 * Text as wide as the widest of its values: every value sits in one grid cell and only the
 * current one shows. A control never changes size when its value changes, so nothing
 * beside it moves.
 */
function Widest({ values, current }: { values: string[]; current: string }) {
  return (
    <span className="inline-grid">
      {values.map((value) => (
        <span
          key={value}
          aria-hidden={value !== current || undefined}
          className={cn(
            "col-start-1 row-start-1 text-center",
            value !== current && "invisible",
          )}
        >
          {value}
        </span>
      ))}
    </span>
  );
}

/** A control's choice drawn small: the colour dot, the size letter, the icon picture, or the state's name. */
function Glyph({
  control,
  value,
  label,
}: {
  control: DockControl;
  value: string;
  label: string;
}) {
  if (control.kind === "swatches")
    return (
      <span
        aria-hidden="true"
        className={cn(
          "size-4 shrink-0 rounded-full border",
          control.swatch[value],
        )}
      />
    );
  if (control.kind === "letters")
    return <span aria-hidden="true">{control.letters[value] ?? label}</span>;
  if (control.kind === "pictures")
    return <Icon icon={control.pictures[value]} size="sm" />;
  return <span aria-hidden="true">{label}</span>;
}

/*
 * The phone dock's control: a button showing the current choice, opening a menu of all of
 * them, each drawn the same way. A tap chooses and closes it at once, so the stage shows
 * the result instead of a menu over it.
 */
function DockMenu({
  control,
  docs,
  chosen,
  preview,
  choose,
}: Omit<ItemProps, "point" | "leave">) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLSpanElement>(null);
  const spec = docs.controls.find((c) => c.key === control.key);
  if (!spec) return null;
  const { key } = control;
  const current = spec.options.find((o) => o.value === chosen[key]);
  return (
    <span ref={wrap} className="contents">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          <ToolButton
            aria-label={`${spec.name}: ${current?.label ?? ""}`}
            className="inline-flex gap-1 px-2 text-label-md text-fg-default"
          >
            {control.kind === "stepper" ? (
              <Widest
                values={spec.options.map((o) => o.label)}
                current={current?.label ?? ""}
              />
            ) : (
              <Glyph
                control={control}
                value={chosen[key]}
                label={current?.label ?? ""}
              />
            )}
            <Icon
              icon={<ChevronDown />}
              size="xs"
              className="text-fg-tertiary"
            />
          </ToolButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top">
          <DropdownMenuRadioGroup
            value={chosen[key]}
            onValueChange={(v) => {
              choose(key, v);
              setOpen(false);
              // Closed this way, focus goes back to the button that opened it.
              wrap.current
                ?.querySelector<HTMLElement>("[aria-haspopup]")
                ?.focus();
            }}
          >
            {spec.options.map((o) => (
              <DropdownMenuRadioItem
                key={o.value}
                value={o.value}
                disabled={!!preview.unavailable(chosen, key, o.value)}
                description={preview.unavailable(chosen, key, o.value)}
              >
                <span className="flex items-center gap-2">
                  {control.kind !== "stepper" && (
                    <span className="flex w-4 justify-center">
                      <Glyph
                        control={control}
                        value={o.value}
                        label={o.label}
                      />
                    </span>
                  )}
                  {o.label}
                </span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}

/*
 * The stage's tools on a phone: the dock's last menu, so the stage stays clear for the
 * component and its 28px buttons don't crowd each other's tap areas. While any tool is on,
 * its button takes the selected tint. A choice closes the menu, as in the other menus.
 */
function ToolsMenu({
  tools,
  toggle,
  reset,
}: {
  tools: Tools;
  toggle: (tool: keyof Tools) => void;
  reset: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLSpanElement>(null);
  const on = tools.slow || tools.reduced || tools.taps;
  return (
    <span ref={wrap} className="contents">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          <ToolButton
            aria-label="Preview tools"
            className={cn(on && "bg-brand-subtle text-fg-on-brand-subtle")}
          >
            <Icon icon={<Ellipsis />} size="sm" />
          </ToolButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="end">
          {(Object.keys(toolNames) as (keyof Tools)[]).map((tool) => (
            <DropdownMenuCheckboxItem
              key={tool}
              checked={tools[tool]}
              onCheckedChange={() => {
                toggle(tool);
                setOpen(false);
                wrap.current
                  ?.querySelector<HTMLElement>("[aria-haspopup]")
                  ?.focus();
              }}
            >
              {toolNames[tool]}
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={reset}>Reset</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}

type ItemProps = {
  control: DockControl;
  docs: Docs;
  chosen: PreviewState;
  preview: ComponentPreview;
  choose: (key: string, value: string) => void;
  point: (key: string, value: string) => void;
  leave: () => void;
};

/** One control in the dock, drawn the way its kind asks. */
function DockItem({
  control,
  docs,
  chosen,
  preview,
  choose,
  point,
  leave,
}: ItemProps) {
  const spec = docs.controls.find((c) => c.key === control.key);
  if (!spec) return null;
  const { key } = control;
  // Pointing at an option of a Segmented control: read which one from the radio under the pointer.
  const pointRadio = (event: React.PointerEvent) => {
    const radio = (event.target as Element).closest("[role=radio]");
    const radios = radio?.parentElement
      ? Array.from(radio.parentElement.querySelectorAll("[role=radio]"))
      : [];
    const option = spec.options[radios.indexOf(radio as Element)];
    if (option) point(key, option.value);
  };

  if (control.kind === "swatches") {
    return (
      <div
        role="radiogroup"
        aria-label={spec.name}
        className="flex shrink-0 items-center"
        onPointerLeave={leave}
      >
        {spec.options.map((o, i) => {
          const on = chosen[key] === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={o.label}
              // A radio group: Tab lands on the chosen one, the arrow keys move and choose.
              tabIndex={on ? 0 : -1}
              onKeyDown={(event) => {
                const by =
                  event.key === "ArrowRight" || event.key === "ArrowDown"
                    ? 1
                    : event.key === "ArrowLeft" || event.key === "ArrowUp"
                      ? -1
                      : 0;
                if (!by) return;
                event.preventDefault();
                const n = spec.options.length;
                const next = (i + by + n) % n;
                choose(key, spec.options[next].value);
                const radios =
                  event.currentTarget.parentElement?.querySelectorAll<HTMLElement>(
                    "[role=radio]",
                  );
                radios?.[next]?.focus();
              }}
              onClick={() => choose(key, o.value)}
              onPointerEnter={() => point(key, o.value)}
              className={cn(
                "inline-grid size-7 cursor-pointer place-items-center rounded-control transition-state hover:bg-lift-hover focus-ring touch-target",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-4 rounded-full border outline-offset-2",
                  // An outline, not a shadow ring, so high-contrast mode keeps it.
                  on && "outline-2 outline-line-strong",
                  control.swatch[o.value],
                )}
              />
            </button>
          );
        })}
      </div>
    );
  }

  if (control.kind === "letters" || control.kind === "pictures") {
    return (
      <div
        className="flex shrink-0"
        onPointerOver={pointRadio}
        onPointerLeave={leave}
      >
        <SegmentedControl
          plain
          label={spec.name}
          value={chosen[key]}
          onValueChange={(v) => choose(key, v)}
          options={spec.options.map((o) =>
            control.kind === "letters"
              ? {
                  value: o.value,
                  label: control.letters[o.value] ?? o.label,
                  spokenLabel: o.label,
                }
              : {
                  value: o.value,
                  label: o.label,
                  icon: <Icon icon={control.pictures[o.value]} />,
                  iconOnly: true,
                },
          )}
        />
      </div>
    );
  }

  // The state stepper: back, the state by name (a menu of all of them), forward.
  const usable = spec.options.filter(
    (o) => !preview.unavailable(chosen, key, o.value),
  );
  const at = usable.findIndex((o) => o.value === chosen[key]);
  const step = (by: number) =>
    choose(key, usable[(at + by + usable.length) % usable.length].value);
  const current = spec.options.find((o) => o.value === chosen[key]);
  return (
    <div
      role="group"
      aria-label={spec.name}
      className="flex shrink-0 items-center"
    >
      <ToolButton
        aria-label={`Previous ${spec.name.toLowerCase()}`}
        onClick={() => step(-1)}
      >
        <Icon icon={<ChevronLeft />} size="sm" directional />
      </ToolButton>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <ToolButton className="min-w-24 px-2 text-label-md text-fg-default">
            <Widest
              values={spec.options.map((o) => o.label)}
              current={current?.label ?? ""}
            />
          </ToolButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start">
          <DropdownMenuRadioGroup
            value={chosen[key]}
            onValueChange={(v) => choose(key, v)}
          >
            {spec.options.map((o) => (
              <DropdownMenuRadioItem
                key={o.value}
                value={o.value}
                disabled={!!preview.unavailable(chosen, key, o.value)}
                description={preview.unavailable(chosen, key, o.value)}
              >
                {o.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <ToolButton
        aria-label={`Next ${spec.name.toLowerCase()}`}
        onClick={() => step(1)}
      >
        <Icon icon={<ChevronRight />} size="sm" directional />
      </ToolButton>
    </div>
  );
}
