import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { locatorRegistry } from '../resilience/LocatorRegistry.js';

export type Gender = 'male' | 'female';

export interface RegistrationUser {
  gender?: Gender;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const fieldDefinitions = {
  firstName: locatorRegistry.registerFirstName,
  lastName: locatorRegistry.registerLastName,
  email: locatorRegistry.registerEmail,
  password: locatorRegistry.registerPassword,
  confirmPassword: locatorRegistry.registerConfirmPassword
} as const;

const genderDefinitions: Record<Gender, (typeof locatorRegistry)[keyof typeof locatorRegistry]> = {
  male: locatorRegistry.registerGenderMale,
  female: locatorRegistry.registerGenderFemale
};

export class RegisterPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectOnRegistrationPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/register(?:\?|$)/);
    await expect(this.page.locator('.page-title h1')).toHaveText('Register');
  }

  async fillForm(user: RegistrationUser): Promise<void> {
    if (user.gender) {
      await (await this.resolve(genderDefinitions[user.gender])).check();
    }

    const values: Array<[keyof typeof fieldDefinitions, string]> = [
      ['firstName', user.firstName],
      ['lastName', user.lastName],
      ['email', user.email],
      ['password', user.password],
      ['confirmPassword', user.confirmPassword]
    ];

    for (const [key, value] of values) {
      if (value !== '') {
        await (await this.resolve(fieldDefinitions[key])).fill(value);
      }
    }
  }

  async submit(): Promise<void> {
    await (await this.resolve(locatorRegistry.registerSubmit)).click();
  }

  async register(user: RegistrationUser): Promise<void> {
    await this.fillForm(user);
    await this.submit();
  }

  async expectSuccessfulRegistration(): Promise<void> {
    await expect(this.page.locator('.result')).toContainText('Your registration completed');
  }

  validationFeedback(): Locator {
    return this.page
      .locator('.field-validation-error, .validation-summary-errors, .message-error')
      .filter({ hasText: /\S/ })
      .first();
  }

  async expectValidationMessage(message: string): Promise<void> {
    const error = this.page
      .locator('.field-validation-error, .validation-summary-errors, .message-error')
      .filter({ hasText: message })
      .first();
    await expect(error).toBeVisible();
    await expect(error).toContainText(message);
    await expect(this.page).toHaveURL(/\/register(?:\?|$)/);
  }
}
