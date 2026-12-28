import { devfortress } from "@/content/site";
import { Drawing } from "../Drawing";
import { ShowcaseDetails, ShowcaseHead, ShowcaseSection } from "../Showcase";

/** Nobody lit yet, then one ring of the crowd per level. */
const CROWD_LEVELS = 7;

export function DevFortress() {
  return (
    <ShowcaseSection showcase={devfortress}>
      <div className="wrap wrap-head">
        <ShowcaseHead showcase={devfortress} />
      </div>
      <div className="crowd" data-scene="devfortress" data-levels={CROWD_LEVELS}>
        <Drawing name="devfortress-crowd" />
      </div>
      <div className="wrap wrap-body">
        <ShowcaseDetails showcase={devfortress} />
      </div>
    </ShowcaseSection>
  );
}
