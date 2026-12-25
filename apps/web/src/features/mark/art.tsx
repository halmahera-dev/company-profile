import "@/components/iso/iso.css";
import { IsoFigure, Solid } from "@/components/iso/react/draw";

import { letters, nearClip, planet, ring } from "./geometry";
import { height, width } from "./view";

export function MarkFigure({ label }: { label: string }) {
  return (
    <div className="iso">
      <IsoFigure width={width} height={height} label={label}>
        <defs>
          <clipPath id="mark-near">
            <polygon points={nearClip} />
          </clipPath>
        </defs>
        <Solid paths={ring} tone="mid" />
        {letters.map(function renderLetter(part, index) {
          return <Solid key={index} paths={part.paths} tone="hi" lit />;
        })}
        <g clipPath="url(#mark-near)">
          <Solid paths={ring} tone="mid" />
        </g>
        <Solid paths={planet} tone="hi" />
      </IsoFigure>
    </div>
  );
}
