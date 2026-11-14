import type { RecipeDocs } from "@/lib/docs";

export const signUpForm: RecipeDocs = {
  name: "Form with validation",
  summary: "A sign-up form: the browser's checks with the system's messages, an optional field, an error the server returns, busy while it sends, and what replaces it when it's done.",
  aliases: ["sign-up form", "registration form", "login form", "sign-in form", "create account", "onboarding form", "contact form"],
  jobs: ["collect details and check them before sending", "show an error the server returns on its field", "replace a form with what happens next"],
  exports: "SignUpForm",
  keep: [
    "The checks are the browser's (required, type, minLength), each with its own FieldError by match; the Field shows the right one, after the person leaves the field, then live.",
    "Optional fields say so in the label; required ones aren't marked.",
    "An error the server returns lands on its field (invalid, and a FieldError with no match) and clears as the person types.",
    "The submit Button is the page's one primary, busy (loading) while it sends; a failed request is a toast, and the form keeps what was typed.",
    "When it's done, what replaces the form takes focus, so the change is read out.",
    "One column, max-w-form, labels above their fields, gap-group between fields.",
  ],
  standsInFor: ["Checkbox"],
};
