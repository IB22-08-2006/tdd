import { ERROR_MESSAGES } from "./assets/error-messages";

type User = {
  avatar: string;
  email: string;
  name: string;
};

const checkEmail = (inputEmail: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEmail);
};

export function createUser(input: any): User {
  if (!checkEmail(input.email)) {
    throw new Error(ERROR_MESSAGES.emailError);
  }

  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name,
  };
}