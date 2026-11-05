"use client";

import { Search, X } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** A form with the browser's checks, a check of its own and a server error; the sizes; what sits inside; read-only and disabled. */
export default function FieldBench() {
  const [sent, setSent] = React.useState("");
  const [taken, setTaken] = React.useState(false);
  const [query, setQuery] = React.useState("");
  return (
    <>
      <form
        id="signup"
        className="flex w-full max-w-form flex-col gap-group"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setTaken(data.get("username") === "taken");
          if (data.get("username") !== "taken") setSent([...data.entries()].map(([k, v]) => `${k}=${v}`).join("&"));
        }}
      >
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input name="name" required autoComplete="name" />
          <FieldError match="valueMissing">Enter your name.</FieldError>
        </Field>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
          <Input name="email" type="email" required autoComplete="email" />
          <FieldError match="valueMissing">Enter your email address.</FieldError>
          <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
        </Field>
        <Field name="password">
          <FieldLabel>Password</FieldLabel>
          <FieldDescription>At least 12 characters.</FieldDescription>
          <Input name="password" type="password" required minLength={12} autoComplete="new-password" />
          <FieldError match="valueMissing">Create a password.</FieldError>
          <FieldError match="tooShort">Use at least 12 characters.</FieldError>
        </Field>
        <Field name="username" invalid={taken} validate={(value) => (value.includes(" ") ? "Use no spaces." : null)}>
          <FieldLabel>Username</FieldLabel>
          <Input name="username" onChange={() => setTaken(false)} />
          <FieldError match="customError">Use no spaces.</FieldError>
          <FieldError>That username is taken. Try another.</FieldError>
        </Field>
        <Field name="company">
          <FieldLabel optional>Company</FieldLabel>
          <Input name="company" autoComplete="organization" />
        </Field>
        <Button type="submit" variant="primary" className="self-start">
          Create account
        </Button>
        <output id="sent">{sent}</output>
      </form>

      <form
        id="search"
        role="search"
        className="flex w-full max-w-form gap-related"
        onSubmit={(event) => event.preventDefault()}
      >
        <Input
          size="sm"
          type="search"
          aria-label="Search files"
          icon={<Search />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          action={query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={() => setQuery("")} /> : undefined}
        />
        <Button type="submit" size="sm">
          Search
        </Button>
      </form>

      <div id="sizes" className="flex w-full max-w-form flex-col gap-related">
        <div className="flex gap-related">
          <Input size="sm" aria-label="Small" />
          <Button size="sm">Go</Button>
        </div>
        <div className="flex gap-related">
          <Input aria-label="Medium" />
          <Button>Go</Button>
        </div>
        <div className="flex gap-related">
          <Input size="lg" aria-label="Large" />
          <Button size="lg">Go</Button>
        </div>
      </div>

      <div id="kinds" className="flex w-full max-w-form flex-col gap-group">
        <Field name="website">
          <FieldLabel>Website</FieldLabel>
          <Input prefix="https://" defaultValue="acme.com" />
        </Field>
        <Field name="weight">
          <FieldLabel>Parcel weight</FieldLabel>
          <Input type="number" suffix="kg" defaultValue="12" />
        </Field>
        <Field name="storeId">
          <FieldLabel>Store ID</FieldLabel>
          <Input readOnly value="st_8f2k" />
        </Field>
        <Field name="plan" disabled>
          <FieldLabel>Plan</FieldLabel>
          <Input value="Starter" readOnly />
        </Field>
      </div>
    </>
  );
}
