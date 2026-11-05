// Generated from components/ui/card.docs.ts by npm run guides:build: example 2, "A grid of link cards". Don't edit.
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const guides = [
  { href: "/learn/routing", title: "Routing", line: "Pages, layouts and links." },
  { href: "/learn/data", title: "Fetching data", line: "On the server, cached." },
  { href: "/learn/forms", title: "Forms", line: "Actions, checks and errors." },
];

export function GuideCards() {
  return (
    <div className="@container">
      <div className="grid gap-group @md:grid-cols-3">
        {guides.map((g) => (
          <Card key={g.href} href={g.href}>
            <CardTitle as="h3">{g.title}</CardTitle>
            <CardDescription>{g.line}</CardDescription>
          </Card>
        ))}
      </div>
    </div>
  );
}
