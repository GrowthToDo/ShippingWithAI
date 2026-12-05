import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Let your AI write your end-of-day report");

export default function Page() {
  return <WorkflowGuide w={workflows["daily-report"]} />;
}
