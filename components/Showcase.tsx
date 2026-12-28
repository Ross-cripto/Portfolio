import type { ReactNode } from "react";
import { TOOLS, toolListLabel, type ShowcaseRecord } from "@/content/site";
import type { SceneName } from "@/lib/motion/levels";
import { Drawing, type DrawingName } from "./Drawing";
import { ArrowIcon } from "./icons";

export function ShowcaseSection({ showcase, children }: { showcase: ShowcaseRecord; children: ReactNode }) {
  return (
    <section className={`showcase ${showcase.id}`} id={showcase.id}>
      {children}
    </section>
  );
}

export function ShowcaseHead({ showcase, oneLine = showcase.oneLine }: { showcase: ShowcaseRecord; oneLine?: ReactNode }) {
  const { name, role, period, link } = showcase;
  return (
    <div className="showcase-head">
      <h2>{name}</h2>
      <div>
        <p className="one-line">{oneLine}</p>
        <p className="meta">
          {role && <span>{role}</span>}
          {period && <span>{period}</span>}
          {link && (
            <a href={link.href}>
              {link.label}
              <ArrowIcon />
            </a>
          )}
        </p>
      </div>
    </div>
  );
}

type ScrollSceneProps = {
  scene: SceneName;
  levels: number;
  levelScroll: `${number}vh`;
  head: ReactNode;
  children: ReactNode;
};

/** A scene that stays on screen while the scroll takes it through its levels. */
export function ScrollScene({ scene, levels, levelScroll, head, children }: ScrollSceneProps) {
  return (
    <div
      className="track"
      data-scene={scene}
      data-levels={levels}
      style={{ "--levels": levels, "--level-scroll": levelScroll }}
    >
      <div className="stage">
        <div className="wrap wrap-head">
          {head}
          <div className="scene-window">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseDetails({ showcase }: { showcase: ShowcaseRecord }) {
  return (
    <>
      <div className="highlights two-columns">
        {showcase.highlights.map(({ lead, rest }) => (
          <p key={lead}>
            <strong>{lead}</strong>
            {rest}
          </p>
        ))}
      </div>
      <ul className="tools" aria-label={toolListLabel}>
        {showcase.tools.map((tool) => (
          <li key={tool} className={TOOLS[tool].wide ? "wide" : undefined}>
            <Drawing name={`tools/${tool}`} />
            <span>{TOOLS[tool].label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export type LabelPlace = { left: string; top: string };

type SteppedShowcaseProps<Step extends string> = {
  showcase: ShowcaseRecord;
  scene: SceneName;
  levelScroll: `${number}vh`;
  drawing: DrawingName;
  /** Horizontal centre of each step, in percent of the drawing's width. */
  cameraCenters: readonly number[];
  steps: readonly Step[];
  places: Record<Step, LabelPlace>;
};

/** A showcase whose drawing advances one labelled step per level. */
export function SteppedShowcase<Step extends string>({
  showcase,
  scene,
  levelScroll,
  drawing,
  cameraCenters,
  steps,
  places,
}: SteppedShowcaseProps<Step>) {
  // The server renders the finished picture: the drawing starts on its last step.
  const lastLevel = steps.length - 1;
  return (
    <ShowcaseSection showcase={showcase}>
      <ScrollScene scene={scene} levels={steps.length} levelScroll={levelScroll} head={<ShowcaseHead showcase={showcase} />}>
        <div className="illustration camera" data-camera={cameraCenters.join(",")}>
          <Drawing name={drawing} />
          {steps.map((step, level) => (
            <span key={step} data-level={level} className={level === lastLevel ? "is-current" : undefined} style={places[step]}>
              {step}
            </span>
          ))}
        </div>
      </ScrollScene>
      <div className="wrap wrap-body">
        <ShowcaseDetails showcase={showcase} />
      </div>
    </ShowcaseSection>
  );
}
