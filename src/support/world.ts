import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

/**
 * The CustomWorld is this project's ScenarioContext: a per-scenario data box.
 *
 * Cucumber creates a brand-new World for every scenario, so the browser
 * objects stored here (browser, context, page) and the test data in `data`
 * belong to that scenario only. Step definitions read the shared page from
 * `this`, so all steps in one scenario drive the same browser — and no
 * state leaks into the next scenario. Never store a browser in a module-level
 * variable: that would share one driver across scenarios.
 */
export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;

  // General-purpose box for scenario data (usernames, ids, anything steps
  // need to pass to each other), same idea as SpecFlow's ScenarioContext.
  private data: Record<string, unknown> = {};

  constructor(options: IWorldOptions) {
    super(options);
  }

  setData<T>(key: string, value: T): void {
    this.data[key] = value;
  }

  getData<T>(key: string): T {
    return this.data[key] as T;
  }

  async init() {
    // Playwright defaults to headless; pass HEADLESS=false locally to watch the run
    const headless = process.env.HEADLESS !== 'false';
    this.browser = await chromium.launch({ headless });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.loginPage = new LoginPage(this.page);
  }

  async cleanup() {
    // Tear down in reverse order; each scenario cleans up after itself.
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);
