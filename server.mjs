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
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed' });

  return serveStatic(req, res, url.pathname);
});

server.listen(PORT, () => {
  console.log(`Studio Pro site running at http://localhost:${PORT}`);
  console.log(`Subscribers → ${SUBSCRIBERS}`);
  console.log(`Enquiries   → ${ENQUIRIES}`);
});
