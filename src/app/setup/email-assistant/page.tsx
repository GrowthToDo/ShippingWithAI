import { pageMeta } from "../../_og/meta";
import { WorkflowGuide } from "../_guide/workflow-guide";
import { workflows } from "../_guide/workflows";

export const metadata = pageMeta("Run your business from your email");

export default function Page() {
  return <WorkflowGuide w={workflows["email-assistant"]} />;
}
