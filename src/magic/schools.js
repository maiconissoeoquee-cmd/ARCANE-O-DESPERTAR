export const MAGIC_SCHOOLS = Object.freeze({
  elemental: ["fire", "water", "ice", "air", "earth", "lightning", "nature"],
  arcane: ["arcane_bolt", "barrier", "amplify", "dispel"],
  spiritual: ["healing", "ward", "light", "shadow", "spirit_sense"],
  summoning: ["familiar", "creature", "weapon", "construct"],
  mental: ["telekinesis", "object_control", "perception", "illusion"],
  spacetime: ["portal", "blink", "slow", "haste"],
  transformation: ["shapeshift", "transmute", "enhance"],
  alchemyRunic: ["enchant", "trap", "seal", "potion"]
});

export const MAGIC_DESIGN_RULES = Object.freeze({
  allowCrossSchoolCombos: true,
  requireResourceCost: true,
  requireCooldownOrCastTime: true,
  serverAuthoritativeInFutureCoop: true
});
