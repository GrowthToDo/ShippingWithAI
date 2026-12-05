import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Find who can introduce you");

export default function Page() {
  return <WorkflowGuide w={workflows["warm-intros"]} />;
}
