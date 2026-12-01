import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("One card, every business, sorted");

export default function Page() {
  return <WorkflowGuide w={workflows["costs-by-business"]} />;
}
