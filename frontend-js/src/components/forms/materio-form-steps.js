import { materioTheme } from "@/lib/materio-theme";

export function buildFormSteps(fields, stepLabels) {
  if (fields.length === 0) return [];

  const hasExplicitSteps = fields.some((f) => f.step != null);

  if (hasExplicitSteps) {
    const stepMap = new Map();
    for (const field of fields) {
      const step = field.step ?? 1;
      if (!stepMap.has(step)) stepMap.set(step, []);
      stepMap.get(step).push(field);
    }

    return [...stepMap.entries()]
      .sort(([a], [b]) => a - b)
      .map(([id, stepFields]) => ({
        id,
        title: stepLabels?.[id]?.title ?? `Step ${id}`,
        description: stepLabels?.[id]?.description,
        fieldNames: stepFields.map((f) => f.name),
      }));
  }

  const perStep = materioTheme.fieldsPerStep;

  if (fields.length <= perStep) {
    return [{
      id: 1,
      title: stepLabels?.[1]?.title ?? "Details",
      description: stepLabels?.[1]?.description,
      fieldNames: fields.map((f) => f.name),
    }];
  }

  const totalSteps = Math.ceil(fields.length / perStep);
  const steps = [];

  for (let i = 0; i < fields.length; i += perStep) {
    const stepNum = Math.floor(i / perStep) + 1;
    const chunk = fields.slice(i, i + perStep);
    steps.push({
      id: stepNum,
      title: stepLabels?.[stepNum]?.title ?? `Step ${stepNum} of ${totalSteps}`,
      description: stepLabels?.[stepNum]?.description,
      fieldNames: chunk.map((f) => f.name),
    });
  }

  return steps;
}

export function getStepFields(fields, step) {
  const nameSet = new Set(step.fieldNames);
  return fields.filter((f) => nameSet.has(f.name));
}

export function validateStepFields(fields, values) {
  return fields.filter((f) => f.required && !values[f.name]?.trim());
}
