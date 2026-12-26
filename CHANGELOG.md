# Changelog

All notable changes to this portfolio, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.10.0] – 2026-12-26

### Added
- Playwright suite runs in the official Playwright Docker image with `docker compose`, so visual tests work locally on Windows with the same Linux baselines as CI
- npm scripts `docker:test`, `docker:visual` and `docker:update-snapshots`

### Changed
- `@playwright/test` is pinned to an exact version that matches the Docker image tag

## [1.9.0] – 2026-12-26

### Added
- Azure DevOps pipeline (`azure-pipelines.yml`) for all test suites, with JUnit results published to the Tests tab and the Playwright report saved as an artifact
- Runs on a self-hosted agent by default, or on a Microsoft-hosted Ubuntu agent when chosen at run time

### Changed
- Playwright visual tests run only in CI on Linux, where their baselines were created

## [1.8.0] – 2026-12-26

### Added
- Client certificate tests in Playwright: client.badssl.com refuses the browser without a certificate, opens with a valid certificate and key passphrase, and a certificate for another origin is not sent. badssl.com's `.p12` file is rejected by OpenSSL 3 because of its legacy encryption, so the PEM version is used
- REQ-SEC-01 in the requirements and the traceability matrix

## [1.7.0] – 2026-12-26

### Added
- Requirements specification ([docs/requirements.md](docs/requirements.md)) for SauceDemo, Restful Booker and the web shop database
- Traceability matrix ([docs/traceability-matrix.md](docs/traceability-matrix.md)) linking requirements, test cases, tools and defects
- This changelog

## [1.6.0] – 2026-12-26

### Added
- Database tests in Python and SQL on a database with 200,000 orders: data quality rules with negative tests, data reconciliation after a migration, and query performance with and without an index
- CI job "Database (Python + SQL)" with an HTML report

## [1.5.0] – 2026-12-26

### Added
- TC-12, TC-13 and TC-14 planned and generated with Playwright Test Agents in Claude Code, then reviewed and corrected
- [AI-assisted testing](docs/ai-assisted-testing.md) write-up
- BUG-04: side menu stays hidden when opened right after page load in WebKit

### Fixed
- TC-10 sometimes lost a typed value in WebKit; the checkout form fill now checks every field before continuing

## [1.4.0] – 2026-12-26

### Added
- Playwright sharding across 3 CI machines with one merged HTML report
- ESLint with the Playwright plugin and a TypeScript type check in CI

## [1.3.0] – 2026-12-25

### Added
- Rest Assured API tests in Java with JSON schema validation, ordered with TestNG `dependsOnMethods`

### Fixed
- Rest Assured requests got status 418 because of the default `Accept` header; it is now exactly `application/json`

## [1.2.0] – 2026-12-25

### Added
- Playwright visual regression tests with baselines created on Linux by a manual workflow
- Accessibility tests with axe-core (WCAG 2.1 AA)
- WebKit desktop project and mobile emulation (Pixel 7, iPhone 14) for the `@smoke` set
- Data-driven tests for checkout validation and product sorting

## [1.1.0] – 2026-12-25

### Added
- Playwright custom fixtures and login once with `storageState`
- Playwright API tests and a hybrid test that prepares the cart without the UI
- Network interception tests
- `@smoke` and `@regression` tags; pull requests run only `@smoke`
- Playwright HTML report published to GitHub Pages

## [1.0.1] – 2026-12-25

### Fixed
- Cypress crashed in Chrome on the CI runner; it now runs in Electron, as locally
- Selenium tests were blocked by Chrome's "Change your password" pop-up; the password manager is turned off in the Chrome options
- Updated GitHub Actions versions

## [1.0.0] – 2026-12-25

### Added
- The same UI scenarios (TC-01 to TC-08) in Playwright, Cypress and Selenium
- Postman collection for Restful Booker, run with Newman
- Test plan, test cases and bug reports BUG-01 to BUG-03
- GitHub Actions workflow running all suites on every push
