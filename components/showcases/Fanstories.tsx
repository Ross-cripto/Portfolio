import { fanstories } from "@/content/site";
import { Drawing } from "../Drawing";
import { ShowcaseDetails, ShowcaseHead, ShowcaseSection } from "../Showcase";

/** The bare podium, its cables, three pieces of the product page, the servers cooling down and the finished scene. */
const PODIUM_LEVELS = 7;

export function Fanstories() {
  return (
    <ShowcaseSection showcase={fanstories}>
      <div className="wrap wrap-head">
        <ShowcaseHead showcase={fanstories} />
      </div>
      <div className="podium" data-scene="fanstories" data-levels={PODIUM_LEVELS}>
        <Drawing name="fanstories-podium" />
      </div>
      <div className="wrap wrap-body">
        <ShowcaseDetails showcase={fanstories} />
      </div>
    </ShowcaseSection>
  );
}
