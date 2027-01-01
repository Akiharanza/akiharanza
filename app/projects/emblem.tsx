import type { ReactNode } from "react";
import type { ProjectId } from "@/lib/site";

// A small picture for each project, drawn here so there are no image files to look after.
const art: Record<ProjectId, { background: string; drawing: ReactNode }> = {
  focus: {
    background: "#1c1d22",
    drawing: (
      <>
        <circle cx="160" cy="80" r="52" fill="none" stroke="#3a3c45" strokeWidth="10" />
        <path d="M160 28a52 52 0 0 1 45 78" fill="none" stroke="#ff6a3d" strokeWidth="10" strokeLinecap="round" />
        <text x="160" y="93" textAnchor="middle" fontSize="38" fontWeight="700" fill="#fff">25</text>
      </>
    ),
  },
  weather: {
    background: "#3f86c9",
    drawing: (
      <>
        <circle cx="185" cy="62" r="30" fill="#ffd24a" />
        <g fill="#fff">
          <circle cx="135" cy="92" r="24" />
          <circle cx="165" cy="80" r="30" />
          <circle cx="193" cy="96" r="20" />
          <rect x="135" y="92" width="58" height="24" />
        </g>
      </>
    ),
  },
  league: {
    background: "#1f5f45",
    drawing: (
      <>
        <g fill="none" stroke="#ffffff55" strokeWidth="2">
          <path d="M160 0v160" />
          <circle cx="160" cy="80" r="56" />
        </g>
        <rect x="104" y="57" width="46" height="46" rx="8" fill="#fff" />
        <rect x="170" y="57" width="46" height="46" rx="8" fill="#fff" />
        <g fontSize="28" fontWeight="700" textAnchor="middle" fill="#14161c">
          <text x="127" y="90">2</text>
          <text x="193" y="90">1</text>
        </g>
      </>
    ),
  },
  f1: {
    background: "#14161c",
    drawing: (
      <>
        <g fill="#fff">
          {[0, 1, 2, 3, 4, 5].flatMap((column) =>
            [0, 1, 2, 3].map((row) => ((column + row) % 2 === 0 ? <rect key={`${column}-${row}`} x={100 + column * 20} y={30 + row * 20} width="20" height="20" /> : null)),
          )}
        </g>
        <path d="M100 124h120" stroke="#e10600" strokeWidth="8" />
      </>
    ),
  },
  entertainment: {
    background: "#3b2a5e",
    drawing: (
      <>
        <ellipse cx="160" cy="80" rx="84" ry="30" fill="none" stroke="#c9b6ff" strokeWidth="4" transform="rotate(-18 160 80)" />
        <circle cx="160" cy="80" r="30" fill="#ffd24a" />
        <path d="M151 66l24 14-24 14z" fill="#3b2a5e" />
        <circle cx="236" cy="50" r="8" fill="#fff" />
        <g fill="#fff">
          <circle cx="70" cy="40" r="2" />
          <circle cx="92" cy="128" r="3" />
          <circle cx="260" cy="118" r="2" />
        </g>
      </>
    ),
  },
};

export function Emblem({ id }: { id: ProjectId }) {
  const { background, drawing } = art[id];
  return (
    <svg viewBox="0 0 320 160" aria-hidden="true" className="block w-full" style={{ background }}>
      {drawing}
    </svg>
  );
}
