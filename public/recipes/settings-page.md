# Settings page

> For AI tools: a recipe, a whole screen built the way the system means its components to be put together. Adapt it to the job: keep what Keep lists, and change the data, the words and the calls.

An account's settings: a profile form that saves, preferences that apply at once, and a delete that asks first.

Also called: preferences, account settings, profile page, settings screen. Use it to: let people change their account and preferences; delete an account safely.

## Uses

- Button (`@/components/ui/button`, guide `button.md`).
- Card (`@/components/ui/card`, guide `card.md`).
- Field (`@/components/ui/field`, guide `field.md`).
- Input (`@/components/ui/input`, guide `input.md`).
- Segmented control (`@/components/ui/segmented-control`, guide `segmented-control.md`).
- Toast (`@/components/ui/toast`, guide `toast.md`).
- Until Switch exists (it's planned): a ghost toggle Button named for the setting.
- Until Alert dialog exists (it's planned): ask in place where the action is (the Button guide shows how).

## Keep

- One primary button on the page: Save profile. Preferences apply as they change, so they have no Save, and nothing else competes with it.
- Each section is a heading (text-heading-md, h2) and its content, gap-group inside and gap-section between, in max-w-reading; the form shares their edges, so fields, cards and the danger zone line up.
- A setting that's on or off is a toggle Button named for what it does (Email me), with the setting's name and what it means on the Card. Its state is read out as pressed.
- An error the server returns lands on its field (invalid, and a FieldError with no match), and clears as the person types. A failed request is a toast with Try again; the form stays as it was.
- Deleting asks in place: the button gives way to the question, with Keep and the danger button that commits, and focus moves with it.

## Code

```tsx
"use client";

import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { toast } from "@/components/ui/toast";

/* ---------- Your data and calls go here ---------- */

const account = { name: "Ada Lovelace", email: "ada@example.com" };

/** Saves the profile; says "taken" when another account has the email. Here it waits and pretends. */
async function saveProfile(data: FormData): Promise<"saved" | "taken"> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return data.get("email") === "taken@example.com" ? "taken" : "saved";
}

async function deleteAccount() {
  await new Promise((resolve) => setTimeout(resolve, 800));
}

/* ---------- The page ---------- */

type Density = "comfortable" | "compact";

export function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [taken, setTaken] = useState(false);
  const [comments, setComments] = useState(true);
  const [digest, setDigest] = useState(false);
  const [density, setDensity] = useState<Density>("comfortable");

  const save = async (form: HTMLFormElement) => {
    setSaving(true);
    try {
      const result = await saveProfile(new FormData(form));
      setTaken(result === "taken");
      if (result === "saved") toast.success("Profile saved");
    } catch {
      toast.error("Your profile wasn't saved", { description: "Check your connection.", action: { label: "Try again", onClick: () => save(form) } });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-reading flex-col gap-section px-gutter py-section">
      <header className="flex flex-col gap-related">
        <h1 className="text-title-sm text-fg-default">Settings</h1>
        <p className="text-body-md text-fg-secondary">Your account, and how the app works for you.</p>
      </header>

      <section aria-labelledby="profile" className="flex flex-col gap-group">
        <h2 id="profile" className="text-heading-md text-fg-default">
          Profile
        </h2>
        <form
          className="flex flex-col gap-group"
          onSubmit={(event) => {
            event.preventDefault();
            save(event.currentTarget);
          }}
        >
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input name="name" defaultValue={account.name} required autoComplete="name" />
            <FieldError match="valueMissing">Enter your name.</FieldError>
          </Field>
          <Field name="email" invalid={taken}>
            <FieldLabel>Email</FieldLabel>
            <FieldDescription>Receipts and sign-in links go here.</FieldDescription>
            <Input name="email" type="email" defaultValue={account.email} required autoComplete="email" onChange={() => setTaken(false)} />
            <FieldError match="valueMissing">Enter your email address.</FieldError>
            <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
            <FieldError>Another account uses that email address.</FieldError>
          </Field>
          <Button type="submit" variant="primary" loading={saving} className="self-start">
            Save profile
          </Button>
        </form>
      </section>

      {/* These take effect at once, so they have no Save of their own. */}
      <section aria-labelledby="notifications" className="flex flex-col gap-group">
        <h2 id="notifications" className="text-heading-md text-fg-default">
          Notifications
        </h2>
        <Card className="flex-row items-center justify-between gap-group">
          <div className="flex flex-col gap-1">
            <CardTitle as="h3">Comments</CardTitle>
            <CardDescription>When someone replies to you or mentions you.</CardDescription>
          </div>
          <Button pressed={comments} onPressedChange={setComments}>
            Email me
          </Button>
        </Card>
        <Card className="flex-row items-center justify-between gap-group">
          <div className="flex flex-col gap-1">
            <CardTitle as="h3">Weekly digest</CardTitle>
            <CardDescription>What happened in your projects, every Monday.</CardDescription>
          </div>
          <Button pressed={digest} onPressedChange={setDigest}>
            Email me
          </Button>
        </Card>
      </section>

      <section aria-labelledby="display" className="flex flex-col gap-group">
        <h2 id="display" className="text-heading-md text-fg-default">
          Display
        </h2>
        <Card className="flex-row items-center justify-between gap-group">
          <div className="flex flex-col gap-1">
            <CardTitle as="h3">Density</CardTitle>
            <CardDescription>Compact fits more rows on the screen.</CardDescription>
          </div>
          <SegmentedControl
            label="Density"
            value={density}
            onValueChange={setDensity}
            options={[
              { value: "comfortable", label: "Comfortable" },
              { value: "compact", label: "Compact" },
            ]}
          />
        </Card>
      </section>

      <section aria-labelledby="danger" className="flex flex-col gap-group">
        <h2 id="danger" className="text-heading-md text-fg-default">
          Delete account
        </h2>
        <Card className="flex-row items-center justify-between gap-group">
          <CardDescription>Your projects and files go with it, for good.</CardDescription>
          <DeleteAccount />
        </Card>
      </section>
    </div>
  );
}

/** Something that destroys asks first, in place: the button gives way to the question. */
function DeleteAccount() {
  const [asking, setAsking] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      <Button ref={start} variant="ghost" icon={<Trash2 />} onClick={() => setAsking(true)}>
        Delete account
      </Button>
    );
  }
  return (
    <div role="group" aria-label="Delete account" className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Delete it for good?</p>
      <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      <Button
        variant="danger"
        loading={deleting}
        onClick={async () => {
          setDeleting(true);
          try {
            await deleteAccount();
            toast("Account deleted");
          } finally {
            setDeleting(false);
            setAsking(false);
          }
        }}
      >
        Delete
      </Button>
    </div>
  );
}
```
