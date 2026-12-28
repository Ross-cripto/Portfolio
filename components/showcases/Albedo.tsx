import Image from "next/image";
import { Fragment } from "react";
import { albedo, albedoCaptions, albedoKeyPhrases } from "@/content/site";
import modelCapture from "@/images/al-model.webp";
import panelCapture from "@/images/al-panel.webp";
import zonesCapture from "@/images/al-zones.webp";
import { Drawing } from "../Drawing";
import { ScrollScene, ShowcaseDetails, ShowcaseHead, ShowcaseSection } from "../Showcase";

const CAPTURE_SIZES = "(max-width: 980px) 90vw, 630px";

/** Horizontal centre of each level, in percent of the model's width. */
const CAMERA_CENTERS = [20, 46, 50];

/** Albedo's line, with one phrase for each level of the scene. */
function OneLine() {
  return (
    <>
      {albedo.oneLine}
      {albedoKeyPhrases.map(({ phrase, after }, level) => (
        <Fragment key={phrase}>
          <span className="keyword" data-level={level}>
            {phrase}
          </span>
          {after}
        </Fragment>
      ))}
    </>
  );
}

export function Albedo() {
  return (
    <ShowcaseSection showcase={albedo}>
      <ScrollScene
        scene="albedo"
        levels={albedoKeyPhrases.length}
        levelScroll="52vh"
        head={<ShowcaseHead showcase={albedo} oneLine={<OneLine />} />}
      >
        <div className="camera model" data-camera={CAMERA_CENTERS.join(",")}>
          <Image src={modelCapture} alt={albedoCaptions.model} quality={90} sizes="(max-width: 980px) 200vw, 1260px" />
          <Drawing name="albedo-overlay" />
        </div>
      </ScrollScene>
      <div className="wrap wrap-body">
        <div className="captures">
          <Image src={zonesCapture} alt={albedoCaptions.zones} quality={90} sizes={CAPTURE_SIZES} />
          <Image src={panelCapture} alt={albedoCaptions.panel} quality={90} sizes={CAPTURE_SIZES} />
        </div>
        <p className="credit">{albedoCaptions.footageCredit}</p>
        <ShowcaseDetails showcase={albedo} />
      </div>
    </ShowcaseSection>
  );
}
