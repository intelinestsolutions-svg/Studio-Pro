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

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const DATA_DIR = join(ROOT, 'data');
const SUBSCRIBERS = join(DATA_DIR, 'subscribers.csv');
const ENQUIRIES = join(DATA_DIR, 'enquiries.csv');
const PORT = Number(process.env.PORT) || 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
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
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ---- Email config (env vars) ---- */
const EMAIL_PROVIDER = process.env.EMAIL_PROVIDER || '';        // 'sendgrid' | 'mailgun' | 'webhook'
const EMAIL_API_KEY = process.env.EMAIL_API_KEY || '';          // API key for provider
const EMAIL_FROM = process.env.EMAIL_FROM || 'Studio Pro <noreply@prostudio.my>';
const EMAIL_WEBHOOK_URL = process.env.EMAIL_WEBHOOK_URL || '';  // Generic webhook URL
const EMAIL_DOMAIN = process.env.EMAIL_DOMAIN || '';            // For Mailgun

async function sendEmail({ to, subject, html, text }) {
  if (!EMAIL_PROVIDER && !EMAIL_WEBHOOK_URL) {
    console.log('[email] No provider configured, skipping send');
    return { ok: true, skipped: true };
  }

  const payload = { to, subject, html, text, from: EMAIL_FROM };

  try {
    let res;
    if (EMAIL_PROVIDER === 'sendgrid') {
      res = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${EMAIL_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: to }], subject }],
          from: { email: EMAIL_FROM.split('<')[1]?.replace('>', '').trim() || 'noreply@prostudio.my', name: 'Studio Pro' },
          content: [{ type: 'text/html', value: html }, { type: 'text/plain', value: text }]
        })
      });
    } else if (EMAIL_PROVIDER === 'mailgun') {
      const form = new URLSearchParams();
      form.append('from', EMAIL_FROM);
      form.append('to', to);
      form.append('subject', subject);
      form.append('html', html);
      form.append('text', text);
      res = await fetch(`https://api.mailgun.net/v3/${EMAIL_DOMAIN}/messages`, {
        method: 'POST',
        headers: { 'Authorization': `Basic ${Buffer.from(`api:${EMAIL_API_KEY}`).toString('base64')}` },
        body: form
      });
    } else if (EMAIL_WEBHOOK_URL) {
      res = await fetch(EMAIL_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }
    if (res && !res.ok) {
      const err = await res.text();
      throw new Error(`Email ${res.status}: ${err}`);
    }
    console.log(`[email] Sent to ${to}`);
    return { ok: true };
  } catch (err) {
    console.error('[email] Failed:', err.message);
    return { ok: false, error: err.message };
  }
}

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

    // Send welcome email (async, don't block response)
    const displayName = name || 'there';
    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a2e; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #0f3460; color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">Welcome to Studio Pro</h1>
        </div>
        <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: none;">
          <p style="font-size: 16px;">Hi ${displayName},</p>
          <p style="font-size: 16px;">Thanks for subscribing to the Studio Pro newsletter. You'll get practical tips for growing your business online — website & SEO advice, Google updates, and the occasional studio update.</p>
          <p style="font-size: 16px;">One short email, roughly once a month. Written for Sabah businesses. Private, and one click to unsubscribe.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://prostudio.my" style="background: #0d9488; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">Visit Studio Pro</a>
          </div>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">
          <p style="font-size: 13px; color: #64748b;">Studio Pro · Web Design & Development · Kota Kinabalu, Sabah<br>
          <a href="https://prostudio.my/privacy.html" style="color: #0d9488;">Privacy Policy</a> · <a href="https://prostudio.my/#newsletter" style="color: #0d9488;">Unsubscribe</a></p>
        </div>
      </body>
      </html>
    `;
    const text = `Welcome to Studio Pro, ${displayName}!\n\nThanks for subscribing to our newsletter. You'll get practical tips for growing your business online — website & SEO advice, Google updates, and the occasional studio update.\n\nOne short email, roughly once a month. Written for Sabah businesses. Private, and one click to unsubscribe.\n\nVisit us: https://prostudio.my\n\nStudio Pro · Kota Kinabalu, Sabah\nUnsubscribe: https://prostudio.my/#newsletter`;

    sendEmail({ to: email, subject: 'Welcome to Studio Pro 👋', html, text }).catch(() => {});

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

/* ---------------- Static files ---------------- */

/*
 * Files that belong to the project, not the public website.
 * These are for the owner's own use — pricing logic, README, the AI knowledge
 * base, server code and the newsletter/enquiry data.
 * They are never served over HTTP.
 */
const INTERNAL_EXT_RE  = /\.(md|markdown|mjs|json|ya?ml|toml|log|env|csv)$/i;
const INTERNAL_NAME_RE = /^(readme|license|changelog|package(-lock)?\.json)$/i;

function isInternalPath(rel) {
  if (rel === '/index.md' || rel === 'index.md') return false;
  const parts = rel.split('/').filter(Boolean);
  if (parts.some((p) => p.startsWith('.'))) return true;  // dotfiles & dot-dirs (.git/, .htaccess, .gitignore)
  if (parts[0] === 'data' || parts[0] === 'docs') return true;  // subscription data / internal docs
  const last = parts[parts.length - 1] || '';
  return INTERNAL_EXT_RE.test(last) || INTERNAL_NAME_RE.test(last);
}

async function send404(res) {
  try {
    const notFound = await readFile(join(ROOT, '404.html'));
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(notFound);
  } catch {
    json(res, 404, { error: 'Not found' });
  }
}

async function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';

  // Block path traversal.
  const target = normalize(join(ROOT, rel));
  if (!target.startsWith(ROOT + sep) && target !== ROOT) {
    return json(res, 403, { error: 'Forbidden' });
  }

  // Never expose project / internal files as part of the website.
  if (isInternalPath(rel)) return send404(res);

  let filePath = target;
  try {
    let info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = join(filePath, 'index.html');
      info = await stat(filePath);
    }
    const type = MIME[extname(filePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': info.size,
      'Link': '</llms.txt>; rel="describedby", </index.md>; rel="alternate"; type="text/markdown"'
    });
    createReadStream(filePath).pipe(res);
  } catch {
    return send404(res);
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'POST' && url.pathname === '/api/subscribe') return handleSubscribe(req, res);
  if (req.method === 'POST' && url.pathname === '/api/contact') return handleContact(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed' });

  return serveStatic(req, res, url.pathname);
});

server.listen(PORT, () => {
  console.log(`Studio Pro site running at http://localhost:${PORT}`);
  console.log(`Subscribers → ${SUBSCRIBERS}`);
  console.log(`Enquiries   → ${ENQUIRIES}`);
});