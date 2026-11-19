// Generated from components/ui/steps.docs.ts by npm run guides:build: example 2, "Setting up webhooks under a page heading, titles as h2". Don't edit.
import { Step, Steps } from "@/components/ui/steps";

export function ReceiveEvents() {
  return (
    <article className="mx-auto flex max-w-reading flex-col gap-section px-gutter">
      <h1 className="text-title-md text-fg-default">Receive events</h1>
      <Steps>
        <Step titleAs="h2" title="Add an endpoint" description="A POST route in your app that answers 200 within five seconds." />
        <Step titleAs="h2" title="Copy the signing secret" description="From Settings, under Webhooks, into your environment as ACME_WEBHOOK_SECRET." />
        <Step titleAs="h2" title="Send a test event" description="From the same page; it shows what your endpoint answered." />
      </Steps>
    </article>
  );
}
