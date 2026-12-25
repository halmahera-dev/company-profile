"use client";

import { useState } from "react";

import { ExampleNote, ExampleRow, ExampleScreen } from "./example-screen";

/** Made-up places, as shares of the map from its top left corner. */
const farms = [
  [0.086, 0.081],
  [0.158, 0.163],
  [0.335, 0.225],
  [0.447, 0.216],
  [0.583, 0.174],
  [0.692, 0.24],
  [0.5, 0.5],
  [0.313, 0.625],
  [0.087, 0.52],
  [0.221, 0.56],
  [0.333, 0.392],
  [0.421, 0.611],
  [0.589, 0.482],
  [0.72, 0.556],
  [0.784, 0.439],
  [0.962, 0.399],
  [0.038, 0.859],
  [0.155, 0.741],
  [0.347, 0.846],
  [0.415, 0.929],
  [0.58, 0.826],
  [0.658, 0.904],
  [0.805, 0.804],
  [0.964, 0.874],
];

const mapArea = { north: 4.7, west: 96.76, degrees: 0.16 };

export function FarmsExample() {
  const [selected, setSelected] = useState(6);
  const [isSent, setIsSent] = useState(false);
  const [across, down] = farms[selected];
  const north = (mapArea.north - down * mapArea.degrees).toFixed(2);
  const east = (mapArea.west + across * mapArea.degrees).toFixed(2);

  const farm = `Farm ${String(selected + 1).padStart(2, "0")}`;
  const place = `${north}° N, ${east}° E`;

  return (
    <ExampleScreen
      title="Coffee batch 0412"
      status={isSent ? "Sent to your buyer" : `${farms.length} farms`}
      statusTone={isSent ? "good" : "plain"}
      announcement={isSent ? "Sent to your buyer." : `${farm}, ${place}`}
      action={{
        label: isSent ? "Start again" : "Send the farm locations",
        onPress: () => setIsSent(!isSent),
        isQuiet: isSent,
      }}
    >
      <div className="farm-map mb-1.5 rounded-xl bg-background">
        {farms.map(function renderFarm([farmAcross, farmDown], index) {
          return (
            <button
              key={index}
              type="button"
              aria-label={`Farm ${index + 1}`}
              aria-pressed={index === selected}
              className="farm-dot"
              style={{ "--across": farmAcross, "--down": farmDown } as React.CSSProperties}
              onClick={() => setSelected(index)}
            />
          );
        })}
      </div>
      <ExampleRow label={farm} isSelected>
        {place}
      </ExampleRow>
      {isSent && (
        <ExampleNote className="swap-in">Your buyer can open all 24 locations.</ExampleNote>
      )}
    </ExampleScreen>
  );
}
