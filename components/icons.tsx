import { PAUSE_ICON_PATH } from "@/lib/icon-paths";

function StrokeIcon({ path }: { path: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export function ArrowIcon() {
  return <StrokeIcon path="M3 11L11 3M4.5 3H11v6.5" />;
}

export function DownloadIcon() {
  return <StrokeIcon path="M7 1.5v8M3.5 6.5L7 10l3.5-3.5M2 12.5h10" />;
}

export function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d={PAUSE_ICON_PATH} />
    </svg>
  );
}
