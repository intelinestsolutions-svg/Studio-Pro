#!/usr/bin/env node
/**
 * Studio Pro — prostudio.my
 * Zero-dependency static site server + newsletter/contact endpoints.
 *
 *   node server.mjs            # http://localhost:8080
 *   PORT=3000 node server.mjs
 *
 * Newsletter sign-ups are appended to  data/subscribers.csv
 * Contact enquiries are appended to    data/enquiries.csv
 *
 * No external packages required.
 */
import { createServer } from 'node:http';
import { readFile, stat, mkdir, appendFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const DATA_DIR = join(ROOT, 'data');
const SUBSCRIBERS = join(DATA_DIR, 'subscribers.csv');
const ENQUIRIES = join(DATA_DIR, 'enquiries.csv');
const PORT = Number(process.env.PORT) || 8080;

/* ---- Stripe config (env vars) ---- */
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || '';
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || '';
const SITE_URL = process.env.SITE_URL || 'https://prostudio.my';

// Tier → 50% deposit in sen (MYR)
const DEPOSIT_AMOUNTS = {
  starter: 80000,   // RM1,600 → RM800
  business: 190000, // RM3,800 → RM1,900
  pro: 375000       // RM7,500 → RM3,750
};

const TIER_LABELS = {
  starter: 'Starter',
  business: 'Business',
  pro: 'Pro / Commerce'
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJSON(req, limit = 32 * 1024) {
  return new Promise((resolvePromise, rejectPromise) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        rejectPromise(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) return resolvePromise({});
      try {
        resolvePromise(JSON.parse(raw));
      } catch {
        rejectPromise(new Error('Invalid JSON'));
      }
    });
    req.on('error', rejectPromise);
  });
}

const csvCell = (value = '') => {
  const s = String(value).replace(/[\r\n]+/g, ' ').trim();
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

async function ensureData(file, header) {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    await stat(file);
  } catch {
    await appendFile(file, header + '\n', 'utf8');
  }
}

async function alreadySubscribed(email) {
  try {
    const csv = await readFile(SUBSCRIBERS, 'utf8');
    const needle = email.toLowerCase();
    return csv.split('\n').some((line) => line.toLowerCase().includes(`,${needle},`) || line.toLowerCase().includes(`,${needle}"`));
  } catch {
    return false;
  }
}

/* ---------------- API ---------------- */
async function handleSubscribe(req, res) {
  let body;
  try {
    body = await readJSON(req);
  } catch {
    return json(res, 400, { error: 'Invalid request.' });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 200);

  if (!EMAIL_RE.test(email)) return json(res, 400, { error: 'Please enter a valid email address.' });
  if (body.consent !== true) return json(res, 400, { error: 'Consent is required to subscribe.' });

  try {
    await ensureData(SUBSCRIBERS, 'timestamp,name,email,source');

    if (await alreadySubscribed(email)) {
      return json(res, 200, { ok: true, message: 'You are already on the list — nothing more to do.' });
    }

    await appendFile(
      SUBSCRIBERS,
      [new Date().toISOString(), csvCell(name), csvCell(email), 'website'].join(',') + '\n',
      'utf8'
    );

    console.log(`[subscribe] ${email}`);
    return json(res, 200, {
      ok: true,
      message: 'Thank you — you are on the list. Watch your inbox for the next issue.'
    });
  } catch (err) {
    console.error('[subscribe] failed:', err);
    return json(res, 500, { error: 'Something went wrong. Please try again later.' });
  }
}

async function handleContact(req, res) {
  let body;
  try {
    body = await readJSON(req);
  } catch {
    return json(res, 400, { error: 'Invalid request.' });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 200);
  const phone = String(body.phone || '').trim().slice(0, 60);
  const message = String(body.message || '').trim().slice(0, 4000);

  if (!name) return json(res, 400, { error: 'Please enter your name.' });
  if (!EMAIL_RE.test(email)) return json(res, 400, { error: 'Please enter a valid email address.' });
  if (!message) return json(res, 400, { error: 'Please tell us what you need.' });

  try {
    await ensureData(ENQUIRIES, 'timestamp,name,email,phone,message');
    await appendFile(
      ENQUIRIES,
      [new Date().toISOString(), csvCell(name), csvCell(email), csvCell(phone), csvCell(message)].join(',') + '\n',
      'utf8'
    );

    console.log(`[contact] ${email}`);
    return json(res, 200, {
      ok: true,
      message: 'Thanks — your enquiry is in. We reply within one working day.'
    });
  } catch (err) {
    console.error('[contact] failed:', err);
    return json(res, 500, { error: 'Something went wrong. Please try again later.' });
  }
}

/* ---------------- Stripe helpers ---------------- */
async function stripeFetch(path, options = {}) {
  if (!STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY not configured');
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'Stripe-Version': '2024-06-20',
      ...(options.headers || {})
    }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || `Stripe ${res.status}`);
  return data;
}

function verifyStripeSignature(payload, signature) {
  if (!STRIPE_WEBHOOK_SECRET) return false;
  const elements = signature.split(',').map(s => s.trim());
  const timestamp = elements.find(e => e.startsWith('t='))?.slice(2);
  const v1 = elements.find(e => e.startsWith('v1='))?.slice(3);
  if (!timestamp || !v1) return false;
  const signedPayload = `${timestamp}.${payload}`;
  const expected = crypto.createHmac('sha256', STRIPE_WEBHOOK_SECRET).update(signedPayload).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected));
}

/* ---------------- Stripe API endpoints ---------------- */
async function handleCreateDeposit(req, res) {
  let body;
  try {
    body = await readJSON(req);
  } catch {
    return json(res, 400, { error: 'Invalid request.' });
  }

  const tier = String(body.tier || '').toLowerCase();
  const email = String(body.email || '').trim().slice(0, 200);

  if (!DEPOSIT_AMOUNTS[tier]) return json(res, 400, { error: 'Invalid tier.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(res, 400, { error: 'Invalid email.' });

  try {
    const session = await stripeFetch('/checkout/sessions', {
      method: 'POST',
      body: new URLSearchParams({
        'mode': 'payment',
        'payment_method_types[]': 'card',
        'payment_method_types[]': 'fpx',
        'customer_email': email,
        'line_items[0][price_data][currency]': 'myr',
        'line_items[0][price_data][unit_amount]': DEPOSIT_AMOUNTS[tier],
        'line_items[0][price_data][product_data][name]': `Studio Pro ${TIER_LABELS[tier]} — 50% deposit`,
        'line_items[0][quantity]': '1',
        'success_url': `${SITE_URL}/#contact?deposit=success&session_id={CHECKOUT_SESSION_ID}`,
        'cancel_url': `${SITE_URL}/#contact?deposit=cancelled`,
        'metadata[tier]': tier,
        'metadata[source]': 'website'
      })
    });

    return json(res, 200, { url: session.url, sessionId: session.id });
  } catch (err) {
    console.error('[create-deposit] failed:', err);
    return json(res, 500, { error: 'Could not create payment session. Please try again.' });
  }
}

async function handleStripeWebhook(req, res) {
  const signature = req.headers['stripe-signature'];
  let payload = '';
  await new Promise((resolve, reject) => {
    req.on('data', c => { payload += c; });
    req.on('end', resolve);
    req.on('error', reject);
  });

  if (!verifyStripeSignature(payload, signature)) {
    console.warn('[stripe-webhook] Invalid signature');
    return json(res, 400, { error: 'Invalid signature' });
  }

  let event;
  try {
    event = JSON.parse(payload);
  } catch {
    return json(res, 400, { error: 'Invalid JSON' });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const tier = session.metadata?.tier;
    const email = session.customer_details?.email || session.customer_email;
    const amount = session.amount_total;
    console.log(`[deposit-paid] tier=${tier} email=${email} amount=${amount} session=${session.id}`);
    // TODO: append to a deposits.csv, trigger notification, etc.
  }

  return json(res, 200, { received: true });
}

/* ---------------- Static files ---------------- */
async function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';

  // Block path traversal.
  const target = normalize(join(ROOT, rel));
  if (!target.startsWith(ROOT + sep) && target !== ROOT) {
    return json(res, 403, { error: 'Forbidden' });
  }

  let filePath = target;
  try {
    let info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = join(filePath, 'index.html');
      info = await stat(filePath);
    }
    const type = MIME[extname(filePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': info.size });
    createReadStream(filePath).pipe(res);
  } catch {
    // Friendly 404.
    try {
      const notFound = await readFile(join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(notFound);
    } catch {
      json(res, 404, { error: 'Not found' });
    }
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'POST' && url.pathname === '/api/subscribe') return handleSubscribe(req, res);
  if (req.method === 'POST' && url.pathname === '/api/contact') return handleContact(req, res);
  if (req.method === 'POST' && url.pathname === '/api/create-deposit') return handleCreateDeposit(req, res);
  if (req.method === 'POST' && url.pathname === '/api/stripe-webhook') return handleStripeWebhook(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed' });

  return serveStatic(req, res, url.pathname);
});

server.listen(PORT, () => {
  console.log(`Studio Pro site running at http://localhost:${PORT}`);
  console.log(`Subscribers → ${SUBSCRIBERS}`);
  console.log(`Enquiries   → ${ENQUIRIES}`);
});
