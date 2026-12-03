import type { Locator, Page } from '@playwright/test';
export type LocatorKind = 'testid'|'id'|'role'|'label'|'placeholder'|'text'|'css';
export type LocatorRole = 'button'|'link'|'radio';
export interface LocatorStrategy { name: string; kind: LocatorKind; value: string; role?: LocatorRole; }
export interface LocatorDefinition {
  elementName: string; primary: LocatorStrategy; fallbacks: LocatorStrategy[];
  allowAI: boolean; critical: boolean;
}
export const locatorRegistry: Record<string, LocatorDefinition> = {
  searchBox: {
    elementName: 'searchBox',
    primary: { name: 'primary-id', kind: 'id', value: 'small-searchterms' },
    fallbacks: [
      { name: 'test-id', kind: 'testid', value: 'small-searchterms' },
      { name: 'css-id', kind: 'css', value: '#small-searchterms' }
    ], allowAI: true, critical: false
  },
  searchButton: {
    elementName: 'searchButton',
    primary: { name: 'primary-css', kind: 'css', value: 'input.button-1.search-box-button' },
    fallbacks: [
      { name: 'semantic-button', kind: 'role', value: 'Search' },
      { name: 'css-search-button', kind: 'css', value: 'input.search-button' },
      { name: 'css-id', kind: 'css', value: '#search-button' }
    ], allowAI: true, critical: false
  },
  registerLink: {
    elementName: 'registerLink',
    primary: { name: 'header-register-class', kind: 'css', value: '.header-links a.ico-register' },
    fallbacks: [
      { name: 'register-href', kind: 'css', value: '.header-links a[href="/register"]' },
      { name: 'register-role', kind: 'role', role: 'link', value: 'Register' }
    ], allowAI: false, critical: true
  },
  loginLink: {
    elementName: 'loginLink',
    primary: { name: 'header-login-class', kind: 'css', value: '.header-links a.ico-login[href="/login"]' },
    fallbacks: [
      { name: 'login-href', kind: 'css', value: 'a.ico-login[href="/login"]' },
      { name: 'login-role', kind: 'role', role: 'link', value: 'Log in' }
    ], allowAI: false, critical: true
  },
  loginEmail: {
    elementName: 'loginEmail',
    primary: { name: 'email-id', kind: 'id', value: 'Email' },
    fallbacks: [
      { name: 'email-name', kind: 'css', value: 'input[name="Email"]' },
      { name: 'email-class', kind: 'css', value: 'input.email' }
    ], allowAI: false, critical: true
  },
  loginPassword: {
    elementName: 'loginPassword',
    primary: { name: 'password-id', kind: 'id', value: 'Password' },
    fallbacks: [
      { name: 'password-name', kind: 'css', value: 'input[name="Password"]' },
      { name: 'password-class', kind: 'css', value: 'input.password' }
    ], allowAI: false, critical: true
  },
  loginSubmit: {
    elementName: 'loginSubmit',
    primary: { name: 'login-submit-class', kind: 'css', value: 'input.login-button[type="submit"]' },
    fallbacks: [
      { name: 'login-submit-value', kind: 'css', value: 'input[type="submit"][value="Log in"]' },
      { name: 'login-submit-role', kind: 'role', value: 'Log in' }
    ], allowAI: false, critical: true
  },
  rememberMe: {
    elementName: 'rememberMe',
    primary: { name: 'remember-id', kind: 'id', value: 'RememberMe' },
    fallbacks: [
      { name: 'remember-name', kind: 'css', value: 'input[name="RememberMe"]' },
      { name: 'remember-label', kind: 'label', value: 'Remember me' }
    ], allowAI: false, critical: false
  },
  forgotPassword: {
    elementName: 'forgotPassword',
    primary: { name: 'recovery-href', kind: 'css', value: 'a[href="/passwordrecovery"]' },
    fallbacks: [
      { name: 'recovery-role', kind: 'role', role: 'link', value: 'Forgot password?' }
    ], allowAI: false, critical: false
  },
  recoveryEmail: {
    elementName: 'recoveryEmail',
    primary: { name: 'recovery-email-id', kind: 'id', value: 'Email' },
    fallbacks: [
      { name: 'recovery-email-name', kind: 'css', value: 'input[name="Email"]' },
      { name: 'recovery-email-class', kind: 'css', value: '.form-fields input.email' }
    ], allowAI: false, critical: true
  },
  recoverySubmit: {
    elementName: 'recoverySubmit',
    primary: { name: 'recovery-submit-class', kind: 'css', value: 'input.password-recovery-button[name="send-email"]' },
    fallbacks: [
      { name: 'recovery-submit-value', kind: 'css', value: 'input[type="submit"][value="Recover"]' },
      { name: 'recovery-submit-role', kind: 'role', value: 'Recover' }
    ], allowAI: false, critical: true
  },
  registerFirstName: {
    elementName: 'registerFirstName',
    primary: { name: 'first-name-id', kind: 'id', value: 'FirstName' },
    fallbacks: [{ name: 'first-name-name', kind: 'css', value: 'input[name="FirstName"]' }],
    allowAI: false, critical: true
  },
  registerLastName: {
    elementName: 'registerLastName',
    primary: { name: 'last-name-id', kind: 'id', value: 'LastName' },
    fallbacks: [{ name: 'last-name-name', kind: 'css', value: 'input[name="LastName"]' }],
    allowAI: false, critical: true
  },
  registerEmail: {
    elementName: 'registerEmail',
    primary: { name: 'register-email-id', kind: 'id', value: 'Email' },
    fallbacks: [{ name: 'register-email-name', kind: 'css', value: 'input[name="Email"]' }],
    allowAI: false, critical: true
  },
  registerPassword: {
    elementName: 'registerPassword',
    primary: { name: 'register-password-id', kind: 'id', value: 'Password' },
    fallbacks: [{ name: 'register-password-name', kind: 'css', value: 'input[name="Password"]' }],
    allowAI: false, critical: true
  },
  registerConfirmPassword: {
    elementName: 'registerConfirmPassword',
    primary: { name: 'confirm-password-id', kind: 'id', value: 'ConfirmPassword' },
    fallbacks: [{ name: 'confirm-password-name', kind: 'css', value: 'input[name="ConfirmPassword"]' }],
    allowAI: false, critical: true
  },
  registerGenderMale: {
    elementName: 'registerGenderMale',
    primary: { name: 'male-radio-id', kind: 'id', value: 'gender-male' },
    fallbacks: [
      { name: 'male-radio-value', kind: 'css', value: 'input[name="Gender"][value="M"]' },
      { name: 'male-radio-role', kind: 'role', role: 'radio', value: 'Male' }
    ],
    allowAI: false, critical: false
  },
  registerGenderFemale: {
    elementName: 'registerGenderFemale',
    primary: { name: 'female-radio-id', kind: 'id', value: 'gender-female' },
    fallbacks: [
      { name: 'female-radio-value', kind: 'css', value: 'input[name="Gender"][value="F"]' },
      { name: 'female-radio-role', kind: 'role', role: 'radio', value: 'Female' }
    ],
    allowAI: false, critical: false
  },
  registerSubmit: {
    elementName: 'registerSubmit',
    primary: { name: 'register-submit-id', kind: 'id', value: 'register-button' },
    fallbacks: [
      { name: 'register-submit-class', kind: 'css', value: 'input.register-next-step-button' },
      { name: 'register-submit-name', kind: 'css', value: 'input[name="register-button"]' }
    ], allowAI: false, critical: true
  }
};
export function buildLocator(page: Page, s: LocatorStrategy): Locator {
  switch(s.kind) {
    case 'testid': return page.getByTestId(s.value);
    case 'id': return page.locator(`#${s.value}`);
    case 'role': return page.getByRole(s.role ?? 'button', { name: s.value, exact: true });
    case 'label': return page.getByLabel(s.value, { exact: true });
    case 'placeholder': return page.getByPlaceholder(s.value, { exact: true });
    case 'text': return page.getByText(s.value, { exact: true });
    case 'css': return page.locator(s.value);
  }
}
