export type TaskFormField = "title" | "date" | "time";
export type TaskFormErrors = Partial<Record<TaskFormField, string>>;

/** Field-level validation only; errors belong beside fields, not in a modal. */
export function validateTaskForm(
  title: string,
  date: Date | null,
  time: string,
): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (!title.trim()) {
    errors.title = "لطفاً عنوان وظیفه را وارد کنید.";
  }
  if (!date || Number.isNaN(date.getTime())) {
    errors.date = "لطفاً تاریخ انجام وظیفه را انتخاب کنید.";
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    errors.time = "لطفاً ساعت انجام را به‌صورت صحیح انتخاب کنید.";
  }
  return errors;
}
