export type TaskTypeDefinition = { id: string; name: string; type: string; isActive?: boolean };
export type TypedTask = { activityTypeDefinitionId?: string | null; activityType?: { name: string } | null };

export function taskTypeOptions(definitions: TaskTypeDefinition[], current?: TypedTask | null) {
  const options = definitions.filter((item) => item.type === "activity_type" && item.isActive !== false).map((item) => ({ value: item.id, label: item.name }));
  if (current?.activityTypeDefinitionId && current.activityType && !options.some((item) => item.value === current.activityTypeDefinitionId)) {
    options.push({ value: current.activityTypeDefinitionId, label: `${current.activityType.name} (غیرفعال)` });
  }
  return options;
}

