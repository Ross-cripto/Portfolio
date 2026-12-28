import { agentSteps, alamops, type AgentStep } from "@/content/site";
import { SteppedShowcase, type LabelPlace } from "../Showcase";

const STEP_PLACES: Record<AgentStep, LabelPlace> = {
  Draft: { left: "11.0%", top: "16.7%" },
  Test: { left: "30.7%", top: "16.7%" },
  Critique: { left: "50.5%", top: "16.7%" },
  Repair: { left: "70.3%", top: "16.7%" },
  Ready: { left: "90.0%", top: "15.3%" },
};

export function Alamops() {
  return (
    <SteppedShowcase
      showcase={alamops}
      scene="alamops"
      levelScroll="34vh"
      drawing="alamops-agent"
      cameraCenters={[11, 30.5, 50, 70, 89]}
      steps={agentSteps}
      places={STEP_PLACES}
    />
  );
}
