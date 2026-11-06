// morph-ds card b2600c05. Its guide is card.md, beside this file: read it before using or changing this component.
import * as React from "react";

import { cn } from "@/lib/cn";

/*
 * A card is one step lighter than whatever it sits on: the lift fill is translucent,
 * so it works on every surface without anyone choosing a level, and a button inside it
 * still lands a step above. It carries shadow-level-1 for when the shadow channel is on.
 */
const base = "flex flex-col gap-1 rounded-card bg-lift p-4 shadow-level-1 text-fg-default";

/** As a link, only the colour changes: links don't shrink when pressed. */
const link = "transition-state focus-ring cursor-pointer hover:bg-lift-hover active:bg-lift-pressed";

type CardAsDiv = React.ComponentProps<"div"> & { href?: undefined };
type CardAsLink = React.ComponentProps<"a"> & {
  /**
   * Makes the whole card one link. Put no other links or buttons inside it: one link
   * can't contain another (rule 18). A card with actions is a plain card.
   */
  href: string;
};
export type CardProps = CardAsDiv | CardAsLink;

/** Groups one thing: a related item, a setting, a summary. */
export function Card(props: CardProps) {
  if (props.href !== undefined) {
    const { className, ...rest } = props;
    return <a className={cn(base, link, className)} {...rest} />;
  }
  const { className, ...rest } = props;
  return <div className={cn(base, className)} {...rest} />;
}

type TitleLevel = "h2" | "h3" | "h4" | "h5" | "h6" | "div";

export type CardTitleProps = React.HTMLAttributes<HTMLElement> & {
  /** The heading level that fits the page's outline. A plain div by default. */
  as?: TitleLevel;
};

/** The card's name. In a link card, it's what the link is called. */
export function CardTitle({ as: Tag = "div", className, ...props }: CardTitleProps) {
  return <Tag className={cn("text-heading-sm", className)} {...props} />;
}

/** One or two lines about it, in secondary text. */
export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-body-sm text-fg-secondary", className)} {...props} />;
}
