import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Know your real margin every month");

export default function Page() {
  return <WorkflowGuide w={workflows["real-margin"]} />;
}
