import Select from "../../../components/select/Select";

import { taskTypeOptions, type TaskTypeDefinition, type TypedTask } from "./taskTypes";
export type { TaskTypeDefinition, TypedTask } from "./taskTypes";

export function TaskTypeLabel({ task }: { task: TypedTask }) {
  return <p className="mt-2 break-words text-[12px] u-color-text-secondary">نوع وظیفه: {task.activityType?.name || "تعیین نشده"}</p>;
}

export default function TaskTypeField({ definitions, current, value, onChange, disabled, inputId }: {
  definitions: TaskTypeDefinition[];
  current?: TypedTask | null;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  inputId: string;
}) {
  return <div className="min-w-0 text-[12px]">
    <label className="mb-1 block" htmlFor={inputId}>نوع وظیفه</label>
    <Select inputId={inputId} options={taskTypeOptions(definitions, current)} value={value} onChange={(next) => onChange(next || "")} isSearchable isClearable isDisabled={disabled} placeholder="تعیین نشده" emptyMessage="نوع فعالیتی در ادمین تعریف نشده است" />
  </div>;
}
