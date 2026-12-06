const trainingPlans = ["Treino de força", "Treino de hipertrofia"];

/** Converts a training plan display name into its URL/database slug. */
export function toPlanSlug(planName: string): string {
  return planName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

/** Finds the canonical training plan name matching the given URL/database slug. */
export function findPlanBySlug(planSlug: string): string | undefined {
  return trainingPlans.find(planName => toPlanSlug(planName) === planSlug);
}

const LOWERCASE_WORDS = new Set(["de", "da", "do", "das", "dos"]);

/** Formats a training plan title in title case while keeping Portuguese prepositions lowercase. */
export function formatPlanTitle(planTitle: string): string {
  return planTitle
    .split(" ")
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index > 0 && LOWERCASE_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export default trainingPlans;
