# Promavtomatika Contact API

Small Node.js API for the contact form. It receives form data and sends a Telegram message.

## Endpoints

- `GET /health`
- `POST /contact`

## Environment

```ini
HOST=0.0.0.0
PORT=8443
ALLOWED_ORIGINS=https://promavtomatika.site,https://www.promavtomatika.site
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
TLS_CERT_PATH=/etc/letsencrypt/live/api.promavtomatika.site/fullchain.pem
TLS_KEY_PATH=/etc/letsencrypt/live/api.promavtomatika.site/privkey.pem
```

The service is intended to run as a dedicated systemd unit on the VPS.
