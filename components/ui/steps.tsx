// morph-ds steps 1d61f1f0. Its guide is steps.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

/** Each step's number, from its place in the list. */
const StepNumber = React.createContext(1);

export type StepsProps = Omit<React.ComponentProps<"ol">, "children"> & {
  /** The steps, each a Step. */
  children: React.ReactNode;
};

/**
 * Numbered steps to follow in order: setting something up, installing, connecting a
 * service. Each step has a title, an optional line under it and its content. It answers
 * to its own width: from 448px each number sits beside its title, with the title and
 * content sharing one edge; narrower, the number stands above its title, so the whole
 * step keeps the list's edge. Still: it shows instructions and doesn't move. Not a
 * progress tracker for a form in stages.
 */
export function Steps({ className, children, ...props }: StepsProps) {
  return (
    <ol className={cn("@container flex flex-col gap-section", className)} {...props}>
      {React.Children.toArray(children)
        .filter(React.isValidElement)
        .map((step, i) => (
          <StepNumber.Provider key={step.key ?? i} value={i + 1}>
            {step}
          </StepNumber.Provider>
        ))}
    </ol>
  );
}

export type StepProps = Omit<React.ComponentProps<"li">, "title"> & {
  /** What to do, in a few words. */
  title: string;
  /** A line under the title: why, or what it needs. */
  description?: React.ReactNode;
  /** The title's element, for the page's heading order. */
  titleAs?: "h2" | "h3" | "h4" | "p";
};

/**
 * One step: its number in a 24px circle as tall as the title's line, so beside it the two
 * centre on each other, then the title, its line, and the content a group's gap below.
 */
export function Step({ title, description, titleAs: Title = "h3", className, children, ...props }: StepProps) {
  const n = React.useContext(StepNumber);
  return (
    <li className={cn("grid grid-cols-1 gap-x-4 gap-y-group @md:grid-cols-[auto_minmax(0,1fr)]", className)} {...props}>
      <div className="flex flex-col gap-related @md:contents">
        <span
          aria-hidden="true"
          className="grid size-6 place-items-center rounded-full bg-lift-hover text-label-sm text-fg-secondary @md:col-start-1 @md:row-start-1"
        >
          {n}
        </span>
        <div className="flex flex-col gap-1 @md:col-start-2 @md:row-start-1">
          <Title className="text-label-lg text-fg-default">{title}</Title>
          {description && <p className="max-w-reading text-body-sm text-fg-secondary">{description}</p>}
        </div>
      </div>
      {children !== undefined && children !== null && <div className="flex min-w-0 flex-col gap-related @md:col-start-2">{children}</div>}
    </li>
  );
}
