/**
 * API smoke check for CI: the shop's product API answers with the shape the UI depends on.
 * Runs before the browser tests so a broken API fails fast and cheap.
 */
const baseUrl = (process.env.BASE_URL || 'https://shop.practice.amit-learning.com').replace(/\/$/, '');

const fail = (message) => {
  console.error(`FAIL: ${message}`);
  process.exit(1);
};

const response = await fetch(`${baseUrl}/api/products`);
if (!response.ok) fail(`GET ${baseUrl}/api/products returned ${response.status}`);

const products = await response.json();
if (!Array.isArray(products)) fail('the product API did not return an array');
if (products.length < 4) fail(`expected at least 4 products, got ${products.length}`);

const mouse = products.find((p) => p.name === 'Wireless Mouse');
if (!mouse) fail('the Wireless Mouse is missing from the product API');
if (mouse.price !== 250) fail(`Wireless Mouse price is ${mouse.price}, expected 250`);
if (typeof mouse.inStock !== 'boolean') fail('inStock is not a boolean');

console.log(`OK: ${products.length} products, Wireless Mouse at ${mouse.price} EGP`);
