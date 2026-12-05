import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Let your AI edit your videos");

export default function Page() {
  return <WorkflowGuide w={workflows["video-editing"]} />;
}
