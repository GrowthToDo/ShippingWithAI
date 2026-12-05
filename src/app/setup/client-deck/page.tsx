import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Make a client deck from your phone");

export default function Page() {
  return <WorkflowGuide w={workflows["client-deck"]} />;
}
