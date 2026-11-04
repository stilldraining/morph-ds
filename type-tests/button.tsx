// Type tests for Button: what must compile, and what must not. npm run typecheck runs
// them; a line marked @ts-expect-error that starts compiling fails the check, so a
// loosened type can't slip through, and a plain line that stops compiling fails too.
import { Plus } from "lucide-react";

import { Button, type ButtonProps, type ButtonVariant } from "@/components/ui/button";

declare const variant: ButtonVariant;
declare const on: boolean;
declare const quiet: boolean;
const rows: { variant: ButtonVariant; label: string }[] = [];

// Must compile: a computed variant, from a value, a condition or a list.
export const fromValue = <Button variant={variant}>Save</Button>;
export const fromCondition = <Button variant={quiet ? "secondary" : "primary"}>Save</Button>;
export const fromList = rows.map((row) => (
  <Button key={row.label} variant={row.variant}>
    {row.label}
  </Button>
));
export function Wrapper(props: ButtonProps) {
  return <Button {...props} />;
}

// Must compile: a toggle on secondary or ghost, a disabled link, a submit, a glyph's name.
export const toggle = <Button variant={quiet ? "ghost" : "secondary"} icon={<Plus />} label="Bold" pressed={on} onPressedChange={() => {}} />;
export const disabledLink = (
  <Button href="/projects/new" disabled>
    New project
  </Button>
);
export const submit = (
  <Button type="submit" variant="primary" loading>
    Save
  </Button>
);
export const glyph = <Button aria-label="Medium">M</Button>;

// Must not compile: each would do nothing, or leave a button nameless.
// @ts-expect-error pressed on a primary button would do nothing.
export const primaryToggle = <Button variant="primary" pressed>Save</Button>;
// @ts-expect-error label is for an icon-only button; text names this one.
export const labelWithText = <Button label="Save">Save</Button>;
// @ts-expect-error an icon-only button needs label to be read out.
export const nameless = <Button icon={<Plus />} />;
