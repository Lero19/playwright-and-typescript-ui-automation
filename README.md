# Playwright and Typescript UI Automation
**Adaptive Quality Engineering | Deterministic-first, AI-assisted testing**

BDD + Playwright + TypeScript framework targeting https://demowebshop.tricentis.com

## Install
Node.js 20+ and npm:
```bash
npm install
npx playwright install chromium
cp .env.example .env
npm run typecheck
npm run test:smoke
```
The test command compiles the TypeScript support code before starting Cucumber. The smoke suite does not need an existing account. Login, cart, and checkout scenarios require a registered account configured as `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` in `.env`.

## Tag-based test commands
```bash
npm test                 # all scenarios
npm run test:smoke        # @smoke
npm run test:login        # @login
npm run test:registration # @registration
npm run test:search       # @search
npm run test:cart         # @cart
npm run test:checkout     # @checkout
npm run test:admin        # @admin
npm run test:regression   # @regression
npm run test:parallel     # all tests, 4 Cucumber workers
```
Cucumber tag expressions can be passed directly:
```bash
npm run test:tag -- "@login and @smoke"
npm run test:tag -- "@regression and not @admin"
```

## Run the regression suite in Docker

Start Docker Desktop with the Linux container engine, then run this from the repository root:

```powershell
docker compose --env-file .env -f infrastructure/docker/docker-compose.yml run --build --rm aegis-runner npm run test:regression
```

The container runs headless. Allure results and logs are written back to the repository's `allure-results/` and `logs/` folders. Generate and open the report with the Allure commands below. The `@regression` suite includes registration and checkout flows against the shared Demo Web Shop, so a run creates test accounts and orders.

## Jenkins regression job

Configure the Jenkins Pipeline job to load `pipelines/Jenkinsfile` from this repository's `main` branch. Add a Jenkins Username with password credential with ID `demo-web-shop-test-account`; use the registered Demo Web Shop test account. The pipeline builds the Docker image, runs lint and unit checks, then runs `npm run test:regression` inside Docker and archives the Allure results and logs.

## Allure reports
Each Gherkin step attaches a screenshot, and each scenario attaches a Playwright trace archive. Generate and open the report after a run:
```bash
npm run allure:generate
npm run allure:open
```
Download a scenario's `*-trace.zip` attachment from Allure to inspect it in Playwright:
```bash
npx playwright show-trace ./scenario-trace.zip
```

## Framework principles
- Cucumber steps express business intent; page objects own UI interactions.
- Locator registry defines primary and manual fallback strategies.
- Deterministic recovery runs before AI; AI is disabled by default.
- Candidate locators must be unique, visible and enabled before use.
- Locator resolution is logged, every Gherkin step attaches a screenshot, and each scenario attaches a Playwright trace.
- The AI response validator rejects malformed locator proposals; AI support remains opt-in.
- Keep credentials and provider keys in environment variables/secrets, never commit `.env`.

## Demo Web Shop
The site is public/shared. Use modest execution concurrency, synthetic data, unique email addresses, and avoid repeated bulk registrations or load testing. Live selectors and flows may change; verify them before expanding coverage.

## Structure
See the project folders for features by business domain, step definitions, page objects, core lifecycle/context, resilience/healing, observability, agents, AI provider abstractions, config, unit tests, Docker, Kubernetes and CI/CD starters.

## Kubernetes note
The sample Job uses Cucumber's own parallel workers. Running several Kubernetes Job pods with the same feature paths would repeat the full suite unless explicit scenario sharding is added. Allure results from parallel workers must be collected/merged before report generation.
