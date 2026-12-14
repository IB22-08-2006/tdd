import { ERROR_MESSAGES } from "./assets/error-messages";

export function sayhello(input: string): string {
  if (typeof input !== "string") {
    throw new Error(ERROR_MESSAGES.stringError);
  }

  return `Hello ${input.toUpperCase()}`;
}
