import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Let your AI pick your video topics");

export default function Page() {
  return <WorkflowGuide w={workflows["content-system"]} />;
}
