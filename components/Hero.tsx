import { layers, navigation, pauseButtonLabels, profile, type LayerName } from "@/content/site";
import { Drawing, type DrawingName } from "./Drawing";
import { PauseIcon } from "./icons";

/** "top" and "labelTop" are percentages of the stack's height. */
type LayerPlace = { drawing: DrawingName; top: string; dropFrom: string; labelTop: string };

const LAYER_PLACES: Record<LayerName, LayerPlace> = {
  Idea: { drawing: "layer-idea", top: "8.23%", dropFrom: "36%", labelTop: "29.88%" },
  Interface: { drawing: "layer-interface", top: "24.46%", dropFrom: "12%", labelTop: "46.12%" },
  Systems: { drawing: "layer-systems", top: "40.69%", dropFrom: "-12%", labelTop: "62.35%" },
  AI: { drawing: "layer-ai", top: "56.93%", dropFrom: "-36%", labelTop: "78.59%" },
};

const FIRST_LEVEL = 0;

function initialState(level: number): string {
  return level === FIRST_LEVEL ? "is-current" : "is-next";
}

export function Hero() {
  const placedLayers = layers.map((layer, level) => ({ ...layer, ...LAYER_PLACES[layer.name], level }));

  return (
    <header className="hero">
      <div
        className="track"
        data-scene="hero"
        data-levels={layers.length}
        style={{ "--levels": layers.length, "--level-scroll": "38vh" }}
      >
        <div className="stage">
          <div className="wrap">
            <nav className="nav" aria-label={navigation.label}>
              <b>{profile.name}</b>
              <div>
                {navigation.links.map(({ label, href }) => (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ))}
              </div>
            </nav>
            <div className="hero-grid">
              <div className="hero-intro">
                <div className="desk">
                  <Drawing name="person" />
                </div>
                <h1>{profile.role}</h1>
                <p className="lede">{profile.lede}</p>
                <p className="lede-more">{profile.ledeMore}</p>
              </div>
              <div className="hero-track" data-pin="">
                <div className="hero-stage">
                  <div className="stack">
                    {/* The last layer is drawn first, so that each earlier one lies over it. */}
                    {placedLayers.toReversed().map(({ name, drawing, top, dropFrom, level }) => (
                      <div
                        key={name}
                        className={`layer ${initialState(level)}`}
                        data-level={level}
                        style={{ top, "--drop-from": dropFrom }}
                      >
                        <Drawing name={drawing} />
                      </div>
                    ))}
                    {placedLayers.map(({ name, evidence, labelTop, level }) => (
                      <div
                        key={name}
                        className={`layer-label ${initialState(level)}`}
                        data-level={level}
                        style={{ top: labelTop }}
                      >
                        <button type="button" aria-pressed={level === FIRST_LEVEL} data-pick={level}>
                          {name}
                        </button>
                        <p>{evidence}</p>
                      </div>
                    ))}
                    <button type="button" className="pause" data-pause="">
                      <PauseIcon />
                      <span data-pause-label="">{pauseButtonLabels.pause}</span>
                    </button>
                  </div>
                  {/* The same text as beside the labels: the stylesheet shows it here below 1240px. */}
                  <div className="layer-note">
                    {placedLayers.map(({ name, evidence, level }) => (
                      <p key={name} data-only-level={level} style={level === FIRST_LEVEL ? undefined : { display: "none" }}>
                        {evidence}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
