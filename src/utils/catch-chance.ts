const HALF_CHANCE_EXP = 150;  // base experience that gives a 50% catch chance
const FALLBACK_CHANCE = 0.5;  // when base_experience is missing

function catchChance(baseExp: number | undefined) {
    return baseExp === undefined ? FALLBACK_CHANCE : HALF_CHANCE_EXP / (HALF_CHANCE_EXP + baseExp);
}

export function tryCatch(baseExp: number | undefined) {
  return Math.random() < catchChance(baseExp); // true = caught
}
