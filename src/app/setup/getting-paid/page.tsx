import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Get paid on time without chasing");

export default function Page() {
  return <WorkflowGuide w={workflows["getting-paid"]} />;
}
