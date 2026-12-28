import { innovacionFiscal, invoiceSteps, type InvoiceStep } from "@/content/site";
import { SteppedShowcase, type LabelPlace } from "../Showcase";

const STEP_PLACES: Record<InvoiceStep, LabelPlace> = {
  "Tax authority": { left: "11.8%", top: "10.4%" },
  Invoices: { left: "33.6%", top: "55.3%" },
  Encrypted: { left: "47.9%", top: "54.5%" },
  "Each client": { left: "70.4%", top: "30.4%" },
};

export function InnovacionFiscal() {
  return (
    <SteppedShowcase
      showcase={innovacionFiscal}
      scene="innovacion-fiscal"
      levelScroll="38vh"
      drawing="innovacion-fiscal-line"
      cameraCenters={[12, 30, 49, 82]}
      steps={invoiceSteps}
      places={STEP_PLACES}
    />
  );
}
