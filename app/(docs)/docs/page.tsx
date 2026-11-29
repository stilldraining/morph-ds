import { DocPageView } from "./doc-page";
import { docFacts } from "./facts";
import { introduction } from "./pages/introduction";

// /docs is Introduction, as on shadcn's and Affect UI's docs. Cached, as the component pages
// are, so the page prerenders whole (a Code block's colouring reads the time while it renders).
export default async function IntroductionPage() {
  "use cache";
  return <DocPageView page={introduction(docFacts())} />;
}
