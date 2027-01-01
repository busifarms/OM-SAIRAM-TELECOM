import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS,
  buildContactWhatsAppMessage,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  filterShowcaseItems,
  normalizePhoneDigits,
  validateContactForm,
} from './enquiry';

test('buildWhatsAppUrl encodes spaces and punctuation accurately', () => {
  const url = buildWhatsAppUrl('Hello! I need a phone & charger.');
  assert.ok(url.startsWith(`https://wa.me/${BUSINESS.whatsappDigits}?text=`));
  assert.equal(
    url,
    `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(
      'Hello! I need a phone & charger.'
    )}`
  );
});

test('buildWhatsAppUrl falls back to general enquiry on blank input', () => {
  const url = buildWhatsAppUrl('   ');
  assert.ok(url.includes('found%20your%20website'));
});

test('buildProductEnquiryMessage references item name and requests current stock', () => {
  const msg = buildProductEnquiryMessage('Latest Smartphones', 'Smartphones');
  assert.equal(
    msg,
    'Hello OM SAIRAM TELECOM! I would like to enquire about Latest Smartphones (Smartphones). Could you please share current stock and pricing?'
  );
});

test('validateContactForm catches empty and invalid values', () => {
  const emptyErrors = validateContactForm({ name: '', phone: '', message: '' });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.message);

  const shortPhoneErrors = validateContactForm({
    name: 'Arjun',
    phone: '98317',
    message: 'Looking for a fast charger',
  });
  assert.equal(shortPhoneErrors.name, undefined);
  assert.ok(shortPhoneErrors.phone);
  assert.equal(shortPhoneErrors.message, undefined);
});

test('validateContactForm accepts valid Indian phone formats', () => {
  const errors = validateContactForm({
    name: 'Ritwik Das',
    phone: '+91 98317 79007',
    message: 'Need smartphone suggestions under my budget.',
  });
  assert.deepEqual(errors, {});
  assert.equal(normalizePhoneDigits('+91 98317 79007'), '919831779007');
});

test('buildContactWhatsAppMessage formats multiline enquiry cleanly', () => {
  const formatted = buildContactWhatsAppMessage({
    name: 'Priya Sen',
    phone: '9830012345',
    message: 'Do you have wireless earbuds available?',
  });
  assert.ok(formatted.includes('Name: Priya Sen'));
  assert.ok(formatted.includes('Phone: 9830012345'));
  assert.ok(formatted.includes('Enquiry: Do you have wireless earbuds available?'));
});

test('filterShowcaseItems returns all items or strictly matching group', () => {
  const sample = [
    { id: '1', group: 'smartphones' as const },
    { id: '2', group: 'wearables' as const },
    { id: '3', group: 'power' as const },
    { id: '4', group: 'smartphones' as const },
  ];
  assert.equal(filterShowcaseItems(sample, 'all').length, 4);
  assert.deepEqual(
    filterShowcaseItems(sample, 'smartphones').map((i) => i.id),
    ['1', '4']
  );
  assert.deepEqual(
    filterShowcaseItems(sample, 'power').map((i) => i.id),
    ['3']
  );
});

test('filterIndiaCatalogue filters by category, brand, and search query', async () => {
  const { INDIA_CATALOGUE, filterIndiaCatalogue } = await import('../data/indiaCatalog');
  assert.ok(INDIA_CATALOGUE.length >= 40);
  const iphones = filterIndiaCatalogue(INDIA_CATALOGUE, 'smartphones', 'Apple', '');
  assert.ok(iphones.length >= 4);
  assert.ok(iphones.every((p) => p.brand === 'Apple' && p.category === 'smartphones'));

  const watches = filterIndiaCatalogue(INDIA_CATALOGUE, 'smartwatches', 'All Brands', '');
  assert.ok(watches.length >= 4);

  const buds = filterIndiaCatalogue(INDIA_CATALOGUE, 'earbuds', 'All Brands', 'sony');
  assert.equal(buds.length, 1);
  assert.equal(buds[0].name, 'Sony WF-1000XM5');
});

test('every model in INDIA_CATALOGUE has a unique existing local real image and clean alt text', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { INDIA_CATALOGUE } = await import('../data/indiaCatalog');
  const seen = new Set<string>();
  for (const product of INDIA_CATALOGUE) {
    const cleanRel = product.image.replace(/^\.?\//, '');
    assert.ok(
      cleanRel.startsWith('assets/real-models/'),
      `Expected assets/real-models/ path for ${product.id}, got ${product.image}`
    );
    assert.ok(!seen.has(cleanRel), `Duplicate image path ${cleanRel} for ${product.id}`);
    seen.add(cleanRel);
    assert.ok(
      !/real\s+(?:product\s+)?real/i.test(product.alt),
      `Doubled alt text detected for ${product.id}: ${product.alt}`
    );
    const diskPath = path.resolve('public', cleanRel);
    assert.ok(fs.existsSync(diskPath), `Missing image file on disk: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 8000, `Suspiciously small image: ${diskPath}`);
  }
  assert.equal(seen.size, INDIA_CATALOGUE.length);
});
