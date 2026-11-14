// Generated from components/ui/steps.docs.ts by npm run guides:build: example 2, "Onboarding steps under a page heading, titles as h2". Don't edit.
import { Step, Steps } from "@/components/ui/steps";

export function GettingStarted() {
  return (
    <article className="mx-auto flex max-w-reading flex-col gap-section px-gutter">
      <h1 className="text-title-md text-fg-default">Getting started</h1>
      <Steps>
        <Step titleAs="h2" title="Invite your team" description="Everyone you invite joins as a member; make admins later." />
        <Step titleAs="h2" title="Connect your calendar" description="Meetings show up beside the tasks they're about." />
        <Step titleAs="h2" title="Plan the first week" description="Drag tasks onto the days you'll do them." />
      </Steps>
    </article>
  );
}
