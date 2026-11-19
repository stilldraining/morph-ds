// morph-ds breadcrumb 1efdb2ad. Its guide is breadcrumb.md, beside this file: read it before using or changing this component.
import * as React from "react";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icon";

export type BreadcrumbItem = {
  label: React.ReactNode;
  /** Where the item goes. The last item is the current page and is never a link. */
  href?: string;
};

export type BreadcrumbProps = Omit<React.ComponentProps<"nav">, "children"> & {
  /** From the top level down to the current page, which comes last. */
  items: readonly BreadcrumbItem[];
};

/** A link back up the trail: quiet until pointed at, colour only. */
const link = "rounded-inline text-fg-tertiary transition-state hover:text-fg-default focus-ring touch-target";

/**
 * Where this page sits, and the way back up. The markup comes with it: a labelled
 * navigation landmark, an ordered list, separators hidden from screen readers and the
 * last item marked as the current page. In a narrow container it becomes one link back
 * to the parent. A long trail wraps for now; once the Menu exists, its middle folds into
 * "…".
 */
export function Breadcrumb({ items, className, "aria-label": ariaLabel = "Breadcrumb", ...props }: BreadcrumbProps) {
  const parent = items.length > 1 ? items[items.length - 2] : undefined;

  return (
    <nav aria-label={ariaLabel} className={cn("@container text-body-sm", className)} {...props}>
      {/* 8px apart, so a link's focus ring (2px out, 2px wide) clears the slashes on either side. */}
      <ol className="hidden flex-wrap items-center gap-2 @md:flex">
        {items.map((item, i) => {
          const current = i === items.length - 1;
          return (
            <React.Fragment key={i}>
              <li className="inline-flex min-w-0 items-center">
                {current ? (
                  <span aria-current="page" className="text-fg-secondary">
                    {item.label}
                  </span>
                ) : item.href ? (
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                ) : (
                  <span className="text-fg-tertiary">{item.label}</span>
                )}
              </li>
              {!current && (
                <li aria-hidden className="text-fg-disabled">
                  /
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
      {/* Narrow: one link back to the parent. */}
      {parent?.href ? (
        <a href={parent.href} className={cn(link, "inline-flex items-center gap-1.5 @md:hidden")}>
          <Icon icon={ArrowLeft} directional />
          {parent.label}
        </a>
      ) : (
        <span aria-current="page" className="text-fg-secondary @md:hidden">
          {items[items.length - 1]?.label}
        </span>
      )}
    </nav>
  );
}
