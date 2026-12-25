import "@/components/iso/iso.css";
import { IsoFigure, Solid } from "@/components/iso/react/draw";

import { letters, nearClip, planet, ring } from "./geometry";
import { height, width } from "./view";

export function MarkFigure() {
  return (
    <div className="iso">
      <IsoFigure
        width={width}
        height={height}
        label="The Halmahera mark. A letter H stands in a ring. A small planet sits on the ring."
      >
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
