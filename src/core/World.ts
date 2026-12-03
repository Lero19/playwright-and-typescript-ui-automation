import { setDefaultTimeout, setWorldConstructor, World } from '@cucumber/cucumber';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { environment } from '../config/environment.js';
import { Logger } from '../observability/Logger.js';
import { CartPage } from '../pages/cart.page.js';
import { CheckoutPage } from '../pages/checkout.page.js';
import { HomePage } from '../pages/home.page.js';
import { LoginPage } from '../pages/login.page.js';
import { PasswordRecoveryPage } from '../pages/password.recovery.page.js';
import { RegisterPage, type RegistrationUser } from '../pages/registration.page.js';
import { SearchPage } from '../pages/search.page.js';
import { ScreenshotManager } from '../observability/ScreenshotManager.js';
import { TraceCollector } from '../observability/TraceCollector.js';

setDefaultTimeout(environment.cucumberTimeoutMs);

export class AegisWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  homePage!: HomePage;
  loginPage!: LoginPage;
  passwordRecoveryPage!: PasswordRecoveryPage;
  registerPage!: RegisterPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  searchPage!: SearchPage;
  currentUser?: RegistrationUser;
  readonly logger = new Logger();
  readonly screenshots = new ScreenshotManager();
  readonly traceCollector = new TraceCollector();

  async start(): Promise<void> {
    const mode = environment.headless ? 'HEADLESS' : 'HEADED';
    this.logger.info({}, `Launching browser in ${mode} mode`);
    const browser = await chromium.launch({
      headless: environment.headless,
      args: environment.headless ? [] : ['--start-maximized']
    });
    try {
      const context = await browser.newContext({
        viewport: environment.headless ? { width: 1280, height: 720 } : null
      });
      await this.traceCollector.start(context);
      const page = await context.newPage();
      page.setDefaultTimeout(environment.timeoutMs);

      this.browser = browser;
      this.context = context;
      this.page = page;
      this.homePage = new HomePage(page);
      this.loginPage = new LoginPage(page);
      this.passwordRecoveryPage = new PasswordRecoveryPage(page);
      this.registerPage = new RegisterPage(page);
      this.cartPage = new CartPage(page);
      this.checkoutPage = new CheckoutPage(page);
      this.searchPage = new SearchPage(page);
    } catch (error) {
      await browser.close();
      throw error;
    }
  }

  async stop(): Promise<void> {
    try {
      await this.context?.close();
    } finally {
      await this.browser?.close();
    }
  }

  getPage(): Page {
    if (!this.page) throw new Error('Page not initialized');
    return this.page;
  }
}
setWorldConstructor(AegisWorld);
