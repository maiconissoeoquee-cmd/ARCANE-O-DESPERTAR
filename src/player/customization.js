export const CHARACTER_CUSTOMIZATION = Object.freeze({
  body: ["frame", "height", "proportions"],
  face: ["preset", "skinTone", "facialDetails"],
  hair: ["style", "color", "facialHair"],
  clothing: ["outfit", "cloak", "armor", "accessories"],
  equipment: ["mainHand", "offHand", "back"],
  persistenceKey: "arcane.character.v1"
});

export const DEFAULT_CHARACTER = Object.freeze({
  body: { frame: "average", height: 1, proportions: "default" },
  face: { preset: "wanderer", skinTone: "#c58f70", facialDetails: "default" },
  hair: { style: "short", color: "#29232a", facialHair: "none" },
  clothing: { outfit: "apprentice", cloak: "worn_cloak", armor: "none", accessories: [] },
  equipment: { mainHand: "wooden_staff", offHand: null, back: null }
});
