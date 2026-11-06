import type { RecipeDocs } from "@/lib/docs";

export const settingsPage: RecipeDocs = {
  name: "Settings page",
  summary: "An account's settings: a profile form that saves, preferences that apply at once, and a delete that asks first.",
  aliases: ["preferences", "account settings", "profile page", "settings screen"],
  jobs: ["let people change their account and preferences", "delete an account safely"],
  exports: "SettingsPage",
  keep: [
    "One primary button on the page: Save profile. Preferences apply as they change, so they have no Save, and nothing else competes with it.",
    "Each section is a heading (text-heading-md, h2) and its content, gap-group inside and gap-section between, in max-w-reading; the form shares their edges, so fields, cards and the danger zone line up.",
    "A setting that's on or off is a toggle Button named for what it does (Email me), with the setting's name and what it means on the Card. Its state is read out as pressed.",
    "An error the server returns lands on its field (invalid, and a FieldError with no match), and clears as the person types. A failed request is a toast with Try again; the form stays as it was.",
    "Deleting asks in place: the button gives way to the question, with Keep and the danger button that commits, and focus moves with it.",
  ],
  standsInFor: ["Switch", "Alert dialog"],
};
