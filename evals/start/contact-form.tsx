"use client";

import { Button } from "@/components/ui/button";

const field = "h-control-md rounded-control border border-line-strong bg-surface-2 px-3 text-body-sm text-fg-default";

export function ContactForm(props: { onSend: (data: FormData) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        props.onSend(new FormData(event.currentTarget));
      }}
    >
      <div className="flex flex-col gap-related">
        <label htmlFor="name" className="text-label-md text-fg-default">
          Name
        </label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div className="flex flex-col gap-related">
        <label htmlFor="email" className="text-label-md text-fg-default">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div className="flex flex-col gap-related">
        <label htmlFor="phone" className="text-label-md text-fg-default">
          Phone (optional)
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
