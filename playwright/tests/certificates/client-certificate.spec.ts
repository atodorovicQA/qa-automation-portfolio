import { test, expect } from '@playwright/test';

/**
 * Client certificate authentication: the site lets the browser in only if it presents
 * a valid client certificate. badssl.com publishes a test certificate whose private key
 * is protected with the passphrase "badssl.com".
 *
 * badssl.com offers the certificate as a .p12 (PFX) file and as a PEM file. The .p12 is
 * encrypted with a legacy algorithm that OpenSSL 3 (used by Node.js and Playwright) rejects
 * with "Unsupported TLS certificate", so the tests use the PEM file: the certificate plus
 * the encrypted private key. With a modern .pfx file the option would be { pfx, passphrase }.
 *
 * The certificate is downloaded at the start of the run instead of being stored in the repo.
 */
const SITE = 'https://client.badssl.com';
const CERTIFICATE_URL = 'https://badssl.com/certs/badssl.com-client.pem';
const PASSPHRASE = 'badssl.com';

let cert: Buffer;
let key: Buffer;

function pemBlock(pem: string, label: string): Buffer {
  const match = pem.match(new RegExp(`-----BEGIN ${label}-----[\\s\\S]+?-----END ${label}-----`));
  if (!match) throw new Error(`${label} not found in ${CERTIFICATE_URL}`);
  return Buffer.from(match[0]);
}

// Run the tests of this file one after another in one worker, so the certificate is downloaded once
test.describe.configure({ mode: 'default' });

test.beforeAll(async ({ playwright }) => {
  const api = await playwright.request.newContext();
  // badssl.com sometimes resets the connection, so the download is retried a few times
  await expect(async () => {
    const response = await api.get(CERTIFICATE_URL, { timeout: 15_000 });
    expect(response.ok(), `could not download ${CERTIFICATE_URL}`).toBeTruthy();
    const pem = await response.text();
    cert = pemBlock(pem, 'CERTIFICATE');
    key = pemBlock(pem, 'ENCRYPTED PRIVATE KEY');
  }).toPass({ intervals: [1_000, 2_000, 5_000], timeout: 45_000 });
  await api.dispose();
});

test.describe('Client certificate authentication', () => {
  test('CERT-01: site rejects a browser without a client certificate', { tag: '@regression' }, async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const response = await page.goto(SITE);

    expect(response?.status()).toBe(400);
    await expect(page.getByText('No required SSL certificate was sent')).toBeVisible();
    await context.close();
  });

  test('CERT-02: site opens with a valid client certificate and passphrase', { tag: '@regression' }, async ({ browser }) => {
    const context = await browser.newContext({
      clientCertificates: [{ origin: SITE, cert, key, passphrase: PASSPHRASE }],
    });
    const page = await context.newPage();

    const response = await page.goto(SITE);

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/client\.badssl\.com/);
    await expect(page.getByText('No required SSL certificate was sent')).toHaveCount(0);
    await context.close();
  });

  test('CERT-03: a certificate configured for another origin is not sent', { tag: '@regression' }, async ({ browser }) => {
    // Certificates are scoped by origin, so this one must not be offered to client.badssl.com
    const context = await browser.newContext({
      clientCertificates: [{ origin: 'https://example.com', cert, key, passphrase: PASSPHRASE }],
    });
    const page = await context.newPage();

    const response = await page.goto(SITE);

    expect(response?.status()).toBe(400);
    await context.close();
  });
});
