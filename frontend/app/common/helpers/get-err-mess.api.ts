import type { ApiResponseError } from "~/types/global/api.response";

export function getFirstErrorMessage(error: ApiResponseError): string | null {
  if (!error.errors) return null;
  const firstField = Object.values(error.errors)[0];
  return firstField[0];
}
