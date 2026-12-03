import type { Gender, RegistrationUser } from '../pages/registration.page.js';

export class TestDataFactory {
  static uniqueEmail(prefix = 'aegis'): string {
    return `${prefix}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`;
  }
  static strongDemoPassword(): string { return `Aegis!${Date.now()}Qa`; }
}

export interface RegistrationUserInput {
  gender: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function resolveUser(input: RegistrationUserInput): RegistrationUser {
  const gender = input.gender.trim().toLowerCase();
  if (gender !== '' && gender !== 'male' && gender !== 'female') {
    throw new Error(`Unsupported registration gender: ${input.gender}`);
  }

  const suffix = Math.random().toString(36).slice(2, 8);
  const password = input.password === 'random'
    ? TestDataFactory.strongDemoPassword()
    : input.password;

  return {
    ...(gender === '' ? {} : { gender: gender as Gender }),
    firstName: input.firstName === 'random' ? `Test${suffix}` : input.firstName,
    lastName: input.lastName === 'random' ? `Customer${suffix}` : input.lastName,
    email: input.email === 'random' ? TestDataFactory.uniqueEmail() : input.email,
    password,
    confirmPassword: input.confirmPassword === 'match'
      ? password
      : input.confirmPassword === 'random'
        ? TestDataFactory.strongDemoPassword()
        : input.confirmPassword
  };
}
