import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Never lose a bill again");

export default function Page() {
  return <WorkflowGuide w={workflows["bill-filing"]} />;
}
