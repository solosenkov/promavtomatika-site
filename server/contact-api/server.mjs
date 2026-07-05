import http from 'node:http';
import https from 'node:https';
import { readFileSync } from 'node:fs';

const config = {
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 3030),
  botToken: process.env.TELEGRAM_BOT_TOKEN,
  chatId: process.env.TELEGRAM_CHAT_ID,
  allowedOrigins: (process.env.ALLOWED_ORIGINS || 'https://promavtomatika.site,https://www.promavtomatika.site')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  tlsCertPath: process.env.TLS_CERT_PATH,
  tlsKeyPath: process.env.TLS_KEY_PATH,
};

const rateLimit = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const MAX_BODY_SIZE = 12_000;

function json(response, status, payload, origin) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': origin || config.allowedOrigins[0] || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  });
  response.end(JSON.stringify(payload));
}

function getOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return '';
  return config.allowedOrigins.includes(origin) ? origin : '';
}

function getClientIp(request) {
  return String(request.headers['x-forwarded-for'] || request.socket.remoteAddress || 'unknown')
    .split(',')[0]
    .trim();
}

function isLimited(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip) || { count: 0, resetAt: now + WINDOW_MS };

  if (entry.resetAt <= now) {
    entry.count = 0;
    entry.resetAt = now + WINDOW_MS;
  }

  entry.count += 1;
  rateLimit.set(ip, entry);
  return entry.count > MAX_REQUESTS;
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > MAX_BODY_SIZE) {
        reject(new Error('Body too large'));
        request.destroy();
      }
    });

    request.on('end', () => resolve(body));
    request.on('error', reject);
  });
}

function clean(value, maxLength) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatMessage(payload) {
  const name = clean(payload.name, 120);
  const company = clean(payload.company, 160);
  const email = clean(payload.email, 180);
  const message = clean(payload.message, 1800);

  if (!name || !email || !message) {
    return null;
  }

  const lines = [
    '<b>Заявка с promavtomatika.site</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(name)}`,
    company ? `<b>Организация:</b> ${escapeHtml(company)}` : '',
    `<b>Email:</b> ${escapeHtml(email)}`,
    '',
    `<b>Задача:</b> ${escapeHtml(message)}`,
  ].filter(Boolean);

  return lines.join('\n');
}

async function sendTelegram(text) {
  if (!config.botToken || !config.chatId) {
    throw new Error('Telegram credentials are not configured');
  }

  const response = await fetch(`https://api.telegram.org/bot${config.botToken}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: config.chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Telegram API error: ${response.status} ${errorBody}`);
  }
}

async function handleRequest(request, response) {
  const origin = getOrigin(request);

  if (request.method === 'OPTIONS') {
    json(response, 204, {}, origin);
    return;
  }

  if (request.url === '/health') {
    json(response, 200, { ok: true }, origin);
    return;
  }

  if (request.method !== 'POST' || request.url !== '/contact') {
    json(response, 404, { ok: false }, origin);
    return;
  }

  if (!origin) {
    json(response, 403, { ok: false, message: 'Origin is not allowed' }, origin);
    return;
  }

  const ip = getClientIp(request);
  if (isLimited(ip)) {
    json(response, 429, { ok: false, message: 'Too many requests' }, origin);
    return;
  }

  try {
    const rawBody = await readBody(request);
    const payload = JSON.parse(rawBody || '{}');

    if (payload.website) {
      json(response, 200, { ok: true }, origin);
      return;
    }

    const message = formatMessage(payload);
    if (!message) {
      json(response, 400, { ok: false, message: 'Invalid payload' }, origin);
      return;
    }

    await sendTelegram(message);
    json(response, 200, { ok: true }, origin);
  } catch (error) {
    console.error(error);
    json(response, 500, { ok: false, message: 'Internal error' }, origin);
  }
}

const server =
  config.tlsCertPath && config.tlsKeyPath
    ? https.createServer(
        {
          cert: readFileSync(config.tlsCertPath),
          key: readFileSync(config.tlsKeyPath),
        },
        handleRequest,
      )
    : http.createServer(handleRequest);

server.listen(config.port, config.host, () => {
  const protocol = config.tlsCertPath && config.tlsKeyPath ? 'https' : 'http';
  console.log(`Contact API listening on ${protocol}://${config.host}:${config.port}`);
});
