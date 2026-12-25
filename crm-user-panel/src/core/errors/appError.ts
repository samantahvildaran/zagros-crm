// An expected, user-facing failure (bad credentials, duplicate email, wrong code...).
// `field` names the form input the message belongs to; without it the message is
// shown as a form-level alert.
export class AppError extends Error {
  field?: string;
  code?: string;

  constructor(message: string, field?: string, code?: string) {
    super(message);
    this.name = "AppError";
    this.field = field;
    this.code = code;
  }
}

export const GENERIC_ERROR_MESSAGE = "Something went wrong. Please try again.";

export const getErrorMessage = (error: unknown) => {
  if (error instanceof AppError) return error.message;
  console.error(error);
  return GENERIC_ERROR_MESSAGE;
};
