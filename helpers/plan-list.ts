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

export default trainingPlans;
