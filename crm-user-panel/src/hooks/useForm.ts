import { useState, type FormEvent } from "react";
import { AppError, getErrorMessage } from "../core/errors/appError";

export type FormErrors<T> = Partial<Record<keyof T, string>>;

// `{ remember: true }` would otherwise infer the literal type `true` and reject unchecking.
type FormValues<T> = { [K in keyof T]: T[K] extends boolean ? boolean : string };

/**
 * Small form state helper for the auth pages: values, per-field errors, a form-level
 * error and the submitting flag.
 *
 * `validate` runs on submit; the first invalid field (matched by its `name`) gets focus.
 * An AppError thrown by `onValid` lands on its field when it names one, otherwise it
 * becomes the form-level error. Editing a field clears its error.
 */
export function useForm<Initial extends Record<string, string | boolean>>(
  initialValues: Initial,
  validate: (values: FormValues<Initial>) => FormErrors<Initial>
) {
  type T = FormValues<Initial>;
  const [values, setValues] = useState<T>(initialValues as T);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [formError, setFormError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = <K extends keyof T>(name: K, value: T[K]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    setFormError(undefined);
  };

  const handleSubmit =
    (onValid: (values: T) => Promise<void>) => async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) return;

      const form = event.currentTarget;
      const focusField = (name: string) =>
        form.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();

      const nextErrors = validate(values);
      const firstInvalid = Object.keys(nextErrors).find((key) => nextErrors[key as keyof T]);
      setErrors(nextErrors);
      setFormError(undefined);
      if (firstInvalid) {
        focusField(firstInvalid);
        return;
      }

      setIsSubmitting(true);
      try {
        await onValid(values);
      } catch (error) {
        if (error instanceof AppError && error.field && error.field in values) {
          setErrors({ [error.field]: error.message } as FormErrors<T>);
          focusField(error.field);
        } else {
          setFormError(getErrorMessage(error));
        }
      } finally {
        setIsSubmitting(false);
      }
    };

  return { values, errors, formError, isSubmitting, setValue, handleSubmit };
}
