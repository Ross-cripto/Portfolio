import { devfortress } from "@/content/site";
import { Drawing } from "../Drawing";
import { ShowcaseDetails, ShowcaseHead, ShowcaseSection } from "../Showcase";

/** The bare podium, its cables, three pieces of the product page, the servers cooling down and the finished scene. */
const PODIUM_LEVELS = 7;

export function DevFortress() {
  return (
    <ShowcaseSection showcase={devfortress}>
      <div className="wrap wrap-head">
        <ShowcaseHead showcase={devfortress} />
      </div>
      <div className="podium" data-scene="devfortress" data-levels={PODIUM_LEVELS}>
        <Drawing name="devfortress-podium" />
      </div>
      <div className="wrap wrap-body">
        <ShowcaseDetails showcase={devfortress} />
      </div>
    </ShowcaseSection>
  );
}
