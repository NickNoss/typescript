import React from "react";
import type { CoursePart } from "../types/courseParts";

interface PartProps {
  part: CoursePart;
}

const assertNever = (value: never): never => {
  throw new Error(`Unhandled part type: ${JSON.stringify(value)}`);
};

const Part: React.FC<PartProps> = ({ part }) => {
  switch (part.kind) {
    case "basic":
      return (
        <div style={{ marginBottom: "1em" }}>
          <div>
            <strong>{part.name}</strong> <strong>({part.exerciseCount})</strong>
          </div>
          <div style={{ fontStyle: "italic" }}>{part.description}</div>
        </div>
      );
    case "group":
      return (
        <div style={{ marginBottom: "1em" }}>
          <div>
            <strong>{part.name}</strong> <strong>({part.exerciseCount})</strong>
          </div>
          <div style={{ fontStyle: "italic" }}>Group projects: {part.groupProjectCount}</div>
        </div>
      );
    case "background":
      return (
        <div style={{ marginBottom: "1em" }}>
          <div>
            <strong>{part.name}</strong> <strong>({part.exerciseCount})</strong>
          </div>
          <div style={{ fontStyle: "italic" }}>{part.description}</div>
          <div>
            Background material:{" "}
            <a href={part.backgroundMaterial} target="_blank" rel="noreferrer">
              {part.backgroundMaterial}
            </a>
          </div>
        </div>
      );
    case "special":
      return (
        <div style={{ marginBottom: "1em" }}>
          <div>
            <strong>{part.name}</strong> <strong>({part.exerciseCount})</strong>
          </div>
          <div style={{ fontStyle: "italic" }}>{part.description}</div>
          <div>Requirements: {part.requirements.join(", ")}</div>
        </div>
      );
    default:
      return assertNever(part);
  }
};

export default Part;
