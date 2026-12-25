"use client";

import { useEffect, useRef } from "react";

import type { Photo } from "./use-cases";

import { playLetters } from "./play-letters";
import "./letter-photo.css";

/** The photo is a normal image. The letters are drawn on top of it, so it also works without them. */
export function LetterPhoto({ photo }: { photo: Photo }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(
    function playWhileMounted() {
      return playLetters(canvasRef.current!, imageRef.current!, photo);
    },
    [photo],
  );

  return (
    <div className="letter-photo">
      <img
        ref={imageRef}
        src={photo.source}
        alt=""
        width={photo.width}
        height={photo.height}
        loading="lazy"
        style={
          {
            "--ratio": photo.width / photo.height,
            "--focus-x": photo.focus.x,
            "--focus-y": photo.focus.y,
            "--brightness": photo.brightness,
          } as React.CSSProperties
        }
      />
      <canvas ref={canvasRef} aria-hidden />
    </div>
  );
}
