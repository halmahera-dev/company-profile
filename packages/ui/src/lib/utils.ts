import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    classGroups: {
      "type-scale": ["type-display", "type-headline", "type-title", "type-lead"],
      "type-text": ["type-body", "type-ui"],
      "field-control": ["field-control", "field-plain"],
    },
    conflictingClassGroups: {
      "type-scale": ["type-text", "font-size", "font-weight", "font-family", "leading", "tracking"],
      "type-text": ["type-scale", "font-size", "leading", "tracking"],
      "font-size": ["type-text"],
    },
  },
});
