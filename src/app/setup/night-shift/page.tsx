import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Give your AI the night shift");

export default function Page() {
  return <WorkflowGuide w={workflows["night-shift"]} />;
}
