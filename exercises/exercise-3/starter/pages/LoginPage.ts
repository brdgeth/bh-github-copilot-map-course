import type { Page, Locator } from "@playwright/test";

/**
 * Page Object for the sample login page.
 *
 * Fill in the TODOs below using the model you're currently testing. The
 * README asks you to generate this three times (Auto, a fast model, and a
 * reasoning model) and compare the results — so keep each version's notes in
 * RESULTS.md.
 *
 * Selectors you can rely on in app/index.html:
 *   #username        - the username input
 *   #password        - the password input
 *   #login-button    - the submit button
 *   #welcome         - success message ("Welcome, <user>")
 *   #error           - error message ("Invalid credentials")
 */
export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to the login page. */
  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  /** Fill in the credentials and submit the form. */
  async login(username: string, password: string): Promise<void> {
    await this.page.locator("#username").fill(username);
    await this.page.locator("#password").fill(password);
    await this.page.locator("#login-button").click();
  }

  /** Return the welcome message locator after a successful login. */
  welcomeMessage(): Locator {
    return this.page.locator("#welcome");
  }

  /** Return the visible error message locator after a failed login. */
  errorMessage(): Locator {
    return this.page.locator("#error");
  }
}
