import Image from "next/image";
import { betterlive, betterliveCaptions } from "@/content/site";
import computerCapture from "@/images/bl-break.webp";
import phoneCapture from "@/images/bl-phone.webp";
import { ShowcaseDetails, ShowcaseHead, ShowcaseSection } from "../Showcase";

export function BetterLive() {
  return (
    <ShowcaseSection showcase={betterlive}>
      <div className="wrap">
        <ShowcaseHead showcase={betterlive} />
        <div className="devices">
          <Image
            className="device-computer"
            src={computerCapture}
            alt={betterliveCaptions.computer}
            quality={90}
            sizes="(max-width: 980px) 90vw, (max-width: 1440px) 72vw, 1050px"
          />
          <Image
            className="device-phone"
            src={phoneCapture}
            alt={betterliveCaptions.phone}
            quality={90}
            sizes="(max-width: 980px) 26vw, 270px"
          />
        </div>
        <ShowcaseDetails showcase={betterlive} />
      </div>
    </ShowcaseSection>
  );
}
