"use client";

import * as React from "react";
import { Accessibility, ChevronDown, ChevronLeft, ChevronRight, Ellipsis, FoldHorizontal, RotateCcw, Scan, Snail } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { CodeBlockFrame } from "@/components/ui/code-block-frame";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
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
import { buttonGroupPreview } from "../previews/button-group";
import { breadcrumbPreview } from "../previews/breadcrumb";
import { cardPreview } from "../previews/card";
import { codePreview } from "../previews/code";
import { codeBlockPreview } from "../previews/code-block";
import { commandLinePreview } from "../previews/command-line";
import { dropdownMenuPreview } from "../previews/dropdown-menu";
import { fieldPreview } from "../previews/field";
import { inputPreview } from "../previews/input";
import { installCommandPreview } from "../previews/install-command";
import { kbdPreview } from "../previews/kbd";
import { segmentedControlPreview } from "../previews/segmented-control";
import { sheetPreview } from "../previews/sheet";
import { sidebarPreview } from "../previews/sidebar";
import { stepsPreview } from "../previews/steps";
import { tablePreview } from "../previews/table";
import { toastPreview } from "../previews/toast";
import { tooltipPreview } from "../previews/tooltip";
import { toHtml, toText } from "../previews/highlight";
import type { ComponentPreview, DockControl, PreviewState } from "../previews/types";
import { setSlowMotion } from "./slow-motion";

/** The reader's computer doesn't change while the page is open. */
const noChanges = () => () => {};

/** Phones, as the components count them: below 40rem. */
const phoneQuery = "(width < 40rem)";
const onPhoneChange = (onChange: () => void) => {
  const query = window.matchMedia(phoneQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** Each component's preview, by its page's address. */
const previews: Record<string, ComponentPreview> = {
  breadcrumb: breadcrumbPreview,
  button: buttonPreview,
  "button-group": buttonGroupPreview,
  card: cardPreview,
  code: codePreview,
  "code-block": codeBlockPreview,
  "command-line": commandLinePreview,
  "install-command": installCommandPreview,
  field: fieldPreview,
  input: inputPreview,
  kbd: kbdPreview,
  "dropdown-menu": dropdownMenuPreview,
  "segmented-control": segmentedControlPreview,
  sheet: sheetPreview,
  sidebar: sidebarPreview,
  steps: stepsPreview,
  table: tablePreview,
  toast: toastPreview,
  tooltip: tooltipPreview,
};

type Docs = NonNullable<ComponentDocs["preview"]>;
type Tools = { slow: boolean; reduced: boolean; taps: boolean; narrow: boolean };
const off: Tools = { slow: false, reduced: false, taps: false, narrow: false };
const toolNames: Record<keyof Tools, string> = {
  slow: "Slow motion",
  reduced: "Reduced motion",
  taps: "Tap area",
  narrow: "Narrow",
};
const toolIcons: Record<keyof Tools, React.ComponentType> = { slow: Snail, reduced: Accessibility, taps: Scan, narrow: FoldHorizontal };

/**
 * The component on its stage: the dock changes it, pointing at a choice previews it, the
 * corner says what the last change means, the rail slows it, reduces its motion or shows
 * its tap areas, and the code below follows every choice.
 */
export function Stage({ slug, name, docs }: { slug: string; name: string; docs: Docs }) {
  const preview = previews[slug];
  // The starting choices, fitted to the reader in the browser (the Kbd to this computer): read
  // as an outside value, so the server's render and the browser's first one agree.
  const fitted = React.useSyncExternalStore(
    noChanges,
    () => JSON.stringify(preview.initial?.(docs.start) ?? docs.start),
    () => JSON.stringify(docs.start),
  );
  const start = React.useMemo(() => JSON.parse(fitted) as PreviewState, [fitted]);
  // What the reader has chosen; nothing yet means the start.
  const [picked, setChosen] = React.useState<PreviewState | null>(null);
  const chosen = picked ?? start;
  const [pointing, setPointing] = React.useState<PreviewState | null>(null);
  const [tools, setTools] = React.useState<Tools>(off);
  // Each Reset builds the preview afresh, so whatever was done in it live (a place chosen, a sidebar
  // collapsed) goes back to the start too.
  const [resets, setResets] = React.useState(0);
  const option = (key: string, value: string) => docs.controls.find((c) => c.key === key)?.options.find((o) => o.value === value);
  // A still component with no controls (Steps) has nothing to explain until a tool is on.
  const firstKey = docs.corner ?? docs.controls[0]?.key ?? "";
  const about = (key: string, value: string) => ({
    title: option(key, value)?.label ?? "",
    text: option(key, value)?.explain ?? "",
  });
  // What the corner says: nothing set means the first control's starting choice, fitted to the
  // reader (the Kbd's corner names this computer, not the stage's default).
  // On a phone, where the component ignores every control (a sheet), the dock leaves them out
  // and the corner says what a phone gets instead.
  const phone = React.useSyncExternalStore(
    onPhoneChange,
    () => window.matchMedia(phoneQuery).matches,
    () => false,
  );
  const phoneOnly = phone && !!docs.phone && preview.dock.every((control) => control.onPhones === false);
  type Note = { title: string; text: string };
  const rest = (state: PreviewState): Note => (phoneOnly ? { title: "On phones", text: docs.phone ?? "" } : about(firstKey, state[firstKey]));
  const [saidSet, setSaid] = React.useState<Note | null>(null);
  const [cornerSet, setCorner] = React.useState<Note | null>(null);
  const said = saidSet ?? rest(start);
  const corner = cornerSet ?? said;
  const shown = pointing ?? chosen;

  // Slow motion runs on the whole page's clock: this stage stops asking for it when it goes.
  React.useEffect(() => () => setSlowMotion(slug, false), [slug]);

  // also: other choices made in the same click, when one choice needs another.
  const choose = (key: string, value: string, also: PreviewState = {}) => {
    if (preview.unavailable(chosen, key, value)) return;
    const next = preview.settle({ ...chosen, ...also, [key]: value });
    setChosen(next);
    setPointing(null);
    const note = about(key, value);
    setSaid(note);
    setCorner(note);
  };
  const point = (key: string, value: string) => {
    if (chosen[key] === value || preview.unavailable(chosen, key, value)) return;
    setPointing(preview.settle({ ...chosen, [key]: value }));
    setCorner(about(key, value));
  };
  const leave = () => {
    setPointing(null);
    setCorner(saidSet);
  };
  const toggle = (tool: keyof Tools) => {
    const next = { ...tools, [tool]: !tools[tool] };
    setTools(next);
    if (tool === "slow") setSlowMotion(slug, next.slow);
    const note = next[tool]
      ? {
          title: toolNames[tool],
          text: docs.tools?.[tool] ?? "",
        }
      : rest(chosen);
    setSaid(note);
    setCorner(note);
  };
  const reset = () => {
    setChosen(null);
    setPointing(null);
    setTools(off);
    setSlowMotion(slug, false);
    setSaid(null);
    setCorner(null);
    setResets((n) => n + 1);
  };

  // Each tool is offered only where it shows something: the docs say what it shows, or leave it out.
  const offered = (Object.keys(toolNames) as (keyof Tools)[]).filter((tool) => docs.tools?.[tool]);
  // On a phone, Narrow is left out: a phone's stage is already narrow.
  const onPhone = offered.filter((tool) => tool !== "narrow");
  const code = preview.code(shown);
  return (
    // While slow motion is on, the stage's own controls (corner, rail, dock, code) take reduced
    // motion: the clock slow motion slows is the whole page's, so their moves jump rather than
    // crawl, and their fades and colours keep their speed (slow-motion.ts). The component's own
    // MotionRoot, below, sets its motion back.
    <MotionConfig reducedMotion={tools.slow ? "always" : "user"}>
      <section id="preview" aria-label="Preview" className="mt-group overflow-hidden rounded-panel border border-line-subtle bg-surface-0">
        {/* The preview spans one column that can shrink, and centres itself in it: so a preview can
            take a share of the stage (a header as wide as reading text, or less on a narrow stage). */}
        {/* A tall stage, for a component that grows (a stacked table), keeps the band under the corner
            and above the dock clear, at one height whatever is chosen, so the dock never moves.
            Nothing in it anchors the page's scrolling: a preview changing shape (a table stacking) would
            otherwise scroll the page, moving the dock out from under the pointer, which undoes the
            preview and moves it back: a loop. */}
        <div
          data-canvas
          style={{ overflowAnchor: "none" }}
          className={cn(
            "relative grid grid-cols-1 items-center px-4 md:px-24",
            preview.tall === "extra" ? "h-152 pt-24" : preview.tall ? "h-128 pt-24" : "h-96",
            // The band above the dock is kept clear; with no dock (Steps) there's no band.
            preview.tall && (preview.dock.length > 0 ? "pb-20" : "pb-4"),
          )}
        >
          {/* The corner: what the last change means. */}
          {corner.title && (
            <motion.div
              key={`${corner.title}|${corner.text}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={motionRole.fade}
              aria-live="polite"
              className="absolute top-4 left-5 flex max-w-inspector flex-col gap-0.5"
            >
              <span className="text-label-md text-fg-default">{corner.title}</span>
              <span className="text-body-sm text-fg-secondary">{corner.text}</span>
            </motion.div>
          )}

          {/* Reduced motion is the system's in-app setting, as MotionRoot gives it to an app. */}
          <MotionRoot reduce={tools.reduced}>
            {/* Tap areas are shown on the component only, not on the stage's own tools. */}
            {/* Narrow: the component in a 320px container, its edges dashed like the tap areas, with nothing drawn behind. */}
            <div
              key={resets}
              data-stage-component=""
              className={cn(
                "flex flex-col items-center",
                tools.taps && "show-touch-targets",
                tools.narrow && "mx-auto w-full max-w-inspector border-x border-dashed border-line-strong px-4 py-2",
              )}
            >
              {preview.render(shown, choose)}
            </div>
          </MotionRoot>

          {/* The tools: how it moves, where it can be tapped and, for a component that answers to its
              container, a narrow container. Each is offered only where it shows something, and a still
              component with nothing to show has no rail. On phones they're the dock's last menu, without
              Narrow: a phone's stage is already narrow. */}
          {offered.length > 0 && (
            <div
              role="toolbar"
              aria-label="Preview tools"
              aria-orientation="vertical"
              className="absolute top-1/2 right-3 flex -translate-y-1/2 flex-col gap-0.5 rounded-card border border-line-subtle bg-surface-1 p-0.5 max-md:hidden"
            >
              {offered.map((tool) => (
                <Tooltip key={tool} content={toolNames[tool]} side="left">
                  <Button
                    variant="ghost"
                    size="xs"
                    icon={React.createElement(toolIcons[tool])}
                    label={toolNames[tool]}
                    pressed={tools[tool]}
                    onPressedChange={() => toggle(tool)}
                  />
                </Tooltip>
              ))}
              <span aria-hidden="true" className="mx-1 my-0.5 border-t border-line-subtle" />
              <Tooltip content="Reset" side="left">
                <Button variant="ghost" size="xs" icon={<RotateCcw />} label="Reset" onClick={reset} />
              </Tooltip>
            </div>
          )}

          {/* The dock: every choice one click away. On phones, one menu per control. A component with
              no controls has none; on phones, where its tools go, only when it has tools there. */}
          {(preview.dock.length > 0 || onPhone.length > 0) && (
            <div className="absolute inset-x-4 bottom-4 flex justify-center">
              {preview.dock.length > 0 && (
                <div
                  role="toolbar"
                  aria-label={`Configure the ${name.toLowerCase()}`}
                  className="flex max-w-full items-center gap-1 rounded-card border border-line-subtle bg-surface-1 p-1 shadow-level-2 max-md:hidden"
                >
                  {preview.dock.map((control, i) => (
                    <React.Fragment key={control.key}>
                      {i > 0 && <DockDivider />}
                      <DockItem control={control} docs={docs} chosen={chosen} preview={preview} choose={choose} point={point} leave={leave} />
                    </React.Fragment>
                  ))}
                </div>
              )}
              <div
                role="toolbar"
                aria-label={`Configure the ${name.toLowerCase()}`}
                className="flex items-center gap-0.5 rounded-card border border-line-subtle bg-surface-1 p-1 shadow-level-2 md:hidden"
              >
                {/* A control the component ignores on phones is left out there, its divider with it. */}
                {preview.dock.map((control, i) => (
                  <span key={control.key} className={cn("contents", control.onPhones === false && "max-sm:hidden")}>
                    {i > 0 && <DockDivider tight />}
                    <DockMenu control={control} docs={docs} chosen={chosen} preview={preview} choose={choose} />
                  </span>
                ))}
                {onPhone.length > 0 && (
                  <>
                    {preview.dock.length > 0 && (
                      <span className={cn("contents", preview.dock.every((control) => control.onPhones === false) && "max-sm:hidden")}>
                        <DockDivider tight />
                      </span>
                    )}
                    <ToolsMenu offered={onPhone} tools={tools} toggle={toggle} reset={reset} />
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        <CodeBlockFrame attached title={preview.file} html={toHtml(code)} text={toText(code)} copiedNote="Paste it into the file where it goes." />
      </section>
    </MotionConfig>
  );
}

/** Between the dock's controls. The phone dock's are tighter, so its row fits a phone. */
function DockDivider({ tight = false }: { tight?: boolean }) {
  return <span aria-hidden="true" className={cn("h-5 shrink-0 border-l border-line-subtle", tight ? "mx-0.5" : "mx-1")} />;
}

/** A control's choice drawn small: the colour dot, the size letter, the icon picture, or the state's name. */
function Glyph({ control, value, label }: { control: DockControl; value: string; label: string }) {
  if (control.kind === "swatches") return <span aria-hidden="true" className={cn("size-4 shrink-0 rounded-full border", control.swatch[value])} />;
  if (control.kind === "letters") return <span aria-hidden="true">{control.letters[value] ?? label}</span>;
  if (control.kind === "pictures") return <Icon icon={control.pictures[value]} size="sm" />;
  return <span aria-hidden="true">{label}</span>;
}

/*
 * The phone dock's control: a button showing the current choice, opening a menu of all of
 * them, each drawn the same way. A tap chooses and closes it at once, so the stage shows
 * the result instead of a menu over it.
 */
function DockMenu({ control, docs, chosen, preview, choose }: Omit<ItemProps, "point" | "leave">) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLSpanElement>(null);
  const spec = docs.controls.find((c) => c.key === control.key);
  if (!spec) return null;
  const { key } = control;
  if (control.kind === "follow") {
    // On a small screen: one menu, the states, then the current one's setting as a tick.
    const current = spec.options.find((o) => o.value === chosen[key]);
    const toggle = control.toggles[chosen[key]];
    const tspec = docs.controls.find((c) => c.key === toggle?.key);
    const onLabel = tspec?.options.find((v) => v.value === toggle?.on)?.label ?? "";
    const offValue = tspec?.options.find((v) => v.value !== toggle?.on)?.value ?? "";
    const isOn = !!toggle && chosen[toggle.key] === toggle.on;
    const done = () => {
      setOpen(false);
      wrap.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
    };
    return (
      <span ref={wrap} className="contents">
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger>
            <Button variant="ghost" size="xs" aria-label={`${spec.name}: ${current?.label ?? ""}${isOn ? `, ${onLabel}` : ""}`}>
              {current?.label ?? ""}
              {isOn && <span className="text-fg-tertiary">{onLabel}</span>}
              <Icon icon={<ChevronDown />} size="xs" className="text-fg-tertiary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top">
            <DropdownMenuRadioGroup
              value={chosen[key]}
              onValueChange={(v) => {
                choose(key, v);
                done();
              }}
            >
              <DropdownMenuLabel>{spec.name}</DropdownMenuLabel>
              {spec.options.map((o) => (
                <DropdownMenuRadioItem key={o.value} value={o.value}>
                  {o.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            {toggle && tspec && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={isOn}
                  onCheckedChange={() => {
                    choose(toggle.key, isOn ? offValue : toggle.on);
                    done();
                  }}
                >
                  {onLabel}
                </DropdownMenuCheckboxItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </span>
    );
  }
  const current = spec.options.find((o) => o.value === chosen[key]);
  return (
    <span ref={wrap} className="contents">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          <Button
            variant="ghost"
            size="xs"
            aria-label={`${spec.name}: ${current?.label ?? ""}`}
            reserve={control.kind === "stepper" ? spec.options.map((o) => o.short ?? o.label) : undefined}
          >
            {control.kind === "stepper" ? (
              (current?.short ?? current?.label ?? "")
            ) : (
              <Glyph control={control} value={chosen[key]} label={current?.label ?? ""} />
            )}
            <Icon icon={<ChevronDown />} size="xs" className="text-fg-tertiary" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top">
          <DropdownMenuRadioGroup
            value={chosen[key]}
            onValueChange={(v) => {
              choose(key, v);
              setOpen(false);
              // Closed this way, focus goes back to the button that opened it.
              wrap.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
            }}
          >
            {/* Its name, which a touch screen can't show on hover. */}
            <DropdownMenuLabel>{spec.name}</DropdownMenuLabel>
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
                      <Glyph control={control} value={o.value} label={o.label} />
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
function ToolsMenu({ offered, tools, toggle, reset }: { offered: (keyof Tools)[]; tools: Tools; toggle: (tool: keyof Tools) => void; reset: () => void }) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLSpanElement>(null);
  const on = offered.some((tool) => tools[tool]);
  return (
    <span ref={wrap} className="contents">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          {/* A menu, not a toggle: selected shows that something in it is on. */}
          <Button variant="ghost" size="xs" icon={<Ellipsis />} label="Preview tools" selected={on} />
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="end">
          {offered.map((tool) => (
            <DropdownMenuCheckboxItem
              key={tool}
              checked={tools[tool]}
              onCheckedChange={() => {
                toggle(tool);
                setOpen(false);
                wrap.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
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
  choose: (key: string, value: string, also?: PreviewState) => void;
  point: (key: string, value: string) => void;
  leave: () => void;
};

/**
 * One control in the dock, named in a tooltip while the pointer is on it or focus is in it:
 * the dock is drawn small, with no words of its own, so the name comes only when it's wanted.
 * Pointing at a choice still previews it and the corner says what it means; the tooltip says
 * which control it belongs to. Touch screens get no tooltips: each menu's first line names it.
 */
function DockItem(props: ItemProps) {
  const name = props.docs.controls.find((c) => c.key === props.control.key)?.name;
  if (!name) return null;
  if (props.control.kind === "follow") return <FollowControl {...props} toggles={props.control.toggles} />;
  return (
    <Tooltip content={name}>
      <div className="flex shrink-0">
        <DockControlBody {...props} />
      </div>
    </Tooltip>
  );
}

/*
 * A state in words, then a switch for the one setting that matters in it (the Sidebar: Open, then
 * Persistent; Closed, then Show icons). Each click does one thing. The switch's place holds every
 * state's switch, stacked, so the dock keeps its width; changing the state crossfades to the other.
 * Pointing previews nothing: the window changes on a click, not under a passing pointer.
 */
function FollowControl({ control, docs, chosen, choose, toggles }: ItemProps & { toggles: Record<string, { key: string; on: string }> }) {
  const spec = docs.controls.find((c) => c.key === control.key);
  if (!spec) return null;
  const { key } = control;
  const here = docs.controls.find((c) => c.key === toggles[chosen[key]]?.key);
  return (
    <>
      <Tooltip content={spec.name}>
        <div className="flex shrink-0">
          <SegmentedControl
            plain
            label={spec.name}
            value={chosen[key]}
            onValueChange={(v) => choose(key, v)}
            options={spec.options.map((o) => ({ value: o.value, label: o.label }))}
          />
        </div>
      </Tooltip>
      <DockDivider />
      <Tooltip content={here?.name ?? spec.name}>
        <div className="inline-grid shrink-0">
          {spec.options.map((o) => {
            const toggle = toggles[o.value];
            const tspec = docs.controls.find((c) => c.key === toggle?.key);
            if (!toggle || !tspec) return null;
            const current = chosen[key] === o.value;
            const on = chosen[toggle.key] === toggle.on;
            const off = tspec.options.find((v) => v.value !== toggle.on)?.value ?? "";
            return (
              <motion.button
                key={toggle.key}
                type="button"
                role="switch"
                aria-checked={on}
                data-toggle={toggle.key}
                inert={!current}
                initial={false}
                animate={{ opacity: current ? 1 : 0 }}
                transition={motionRole.fade}
                onClick={() => choose(toggle.key, on ? off : toggle.on)}
                className={cn(
                  "col-start-1 row-start-1 inline-flex h-7 cursor-pointer items-center justify-between gap-2 rounded-control px-3 text-label-md whitespace-nowrap transition-state hover:bg-lift-hover focus-ring touch-target",
                  on ? "text-fg-default" : "text-fg-secondary hover:text-fg-default",
                )}
              >
                {tspec.options.find((v) => v.value === toggle.on)?.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-4 w-7 shrink-0 items-center rounded-full border px-0.5 transition-state",
                    on ? "border-line-brand bg-brand" : "border-line-strong",
                  )}
                >
                  {/* The knob slides on the layout spring in CSS, off Motion's clock, so the stage's
                      slow motion (which slows that clock) never reaches the stage's own controls. */}
                  <span className={cn("motion-layout flex", on && "translate-x-3")}>
                    <span className={cn("size-2.5 rounded-full bg-current transition-state", on ? "text-fg-on-brand" : "text-fg-secondary")} />
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </Tooltip>
    </>
  );
}

/** A dock control, drawn the way its kind asks. */
function DockControlBody({ control, docs, chosen, preview, choose, point, leave }: ItemProps) {
  const spec = docs.controls.find((c) => c.key === control.key);
  if (!spec) return null;
  const { key } = control;
  // Pointing at an option of a Segmented control: read which one from the radio under the pointer.
  const pointRadio = (event: React.PointerEvent) => {
    const radio = (event.target as Element).closest("[role=radio]");
    const radios = radio?.parentElement ? Array.from(radio.parentElement.querySelectorAll("[role=radio]")) : [];
    const option = spec.options[radios.indexOf(radio as Element)];
    if (option) point(key, option.value);
  };

  if (control.kind === "swatches") {
    return (
      <div role="radiogroup" aria-label={spec.name} className="flex shrink-0 items-center" onPointerLeave={leave}>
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
                const by = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
                if (!by) return;
                event.preventDefault();
                const n = spec.options.length;
                const next = (i + by + n) % n;
                choose(key, spec.options[next].value);
                const radios = event.currentTarget.parentElement?.querySelectorAll<HTMLElement>("[role=radio]");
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
      <div className="flex shrink-0" onPointerOver={pointRadio} onPointerLeave={leave}>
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
  const usable = spec.options.filter((o) => !preview.unavailable(chosen, key, o.value));
  const at = usable.findIndex((o) => o.value === chosen[key]);
  const step = (by: number) => choose(key, usable[(at + by + usable.length) % usable.length].value);
  const current = spec.options.find((o) => o.value === chosen[key]);
  return (
    <div role="group" aria-label={spec.name} className="flex shrink-0 items-center">
      <Button variant="ghost" size="xs" icon={<ChevronLeft />} directional label={`Previous ${spec.name.toLowerCase()}`} onClick={() => step(-1)} />
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" size="xs" reserve={spec.options.map((o) => o.label)}>
            {current?.label ?? ""}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start">
          <DropdownMenuRadioGroup value={chosen[key]} onValueChange={(v) => choose(key, v)}>
            <DropdownMenuLabel>{spec.name}</DropdownMenuLabel>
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
      <Button variant="ghost" size="xs" icon={<ChevronRight />} directional label={`Next ${spec.name.toLowerCase()}`} onClick={() => step(1)} />
    </div>
  );
}
