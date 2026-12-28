import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ToolId } from "@/content/site";

export type DrawingName =
  | "person"
  | "person-thinking"
  | "layer-idea"
  | "layer-interface"
  | "layer-systems"
  | "layer-ai"
  | "devfortress-podium"
  | "alamops-agent"
  | "innovacion-fiscal-line"
  | "albedo-overlay"
  | `tools/${ToolId}`;

/** Puts an SVG of drawings/ into the HTML, so that the styles and the scripts can reach its parts. */
export function Drawing({ name }: { name: DrawingName }) {
  const markup = readFileSync(join(process.cwd(), "drawings", `${name}.svg`), "utf8");
  return <div className="drawing" dangerouslySetInnerHTML={{ __html: markup }} />;
}
