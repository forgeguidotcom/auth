# Authenticator: 2FA mini app for Telegram

A Google/Microsoft Authenticator replacement that lives inside Telegram, in Telegram's own blue and white, guided by Utya.

## What's in the folder

```
index.html        the mini app
css/app.css       styles
js/app.js         app logic (codes, vault, UI)
lib/              jsQR (QR reading) and qrcode-generator (QR drawing), both MIT
js/icons.js       Lucide icons (ISC licence, see lib/LUCIDE-LICENSE.txt)
stickers/         animated Utya stickers
bot/              the bot that opens the app
```

## Put it online (5 minutes)

1. **Host the folder over HTTPS.** Easiest: GitHub Pages.
   - Create a repo, upload everything except `bot/`, then Settings › Pages › Deploy from branch `main`.
   - You get `https://<you>.github.io/<repo>/`.
2. **Create the bot**: message @BotFather, `/newbot`, copy the token.
3. **Run the bot** (any PC or a small server):
   ```
   cd bot
   pip install -r requirements.txt
   export BOT_TOKEN="..."
   export WEBAPP_URL="https://<you>.github.io/<repo>/"
   python bot.py
   ```
   On Windows use `set BOT_TOKEN=...` instead of `export`.
4. Optional: in @BotFather run `/newapp` to get a direct `t.me/yourbot/app` link, and `/setmenubutton` if you want the menu button without running the bot.

The app itself needs no server: once hosted, it works even when the bot is offline, because the menu button opens it directly.

## Features

- **Three ways to add**: camera scan (Telegram on phone), paste/drop a screenshot (Ctrl+V anywhere), or type the setup key. Pasting an `otpauth://` link works too.
- **Google Authenticator import**: scan its "Transfer accounts" QR and every account comes over at once, including multi-part exports.
- **Steam Guard codes**, SHA1/256/512, 6/7/8 digits, 30/60s.
- **Categories** detected automatically (Gaming, Social, Crypto, Finance, Work, Email), plus Favorites, search and sorting (custom, A–Z, recent, most used).
- **Next code preview** in the last 10 seconds, countdown rings, tap to copy.
- **Hide codes** mode for shared screens: codes show only when tapped.
- **Security tab**: score, checklist with one-tap fixes, automatic clock correction.
- **Biometric unlock** (Face ID / fingerprint) through Telegram's BiometricManager.
- **Encrypted backups**: export/import a text backup, transfer QR per account.
- **Themes**: Light (Telegram day), Dark (Telegram night blue), or follow Telegram.

## Security model

- Codes are computed on the device with WebCrypto. Nothing is sent to the bot or any server.
- The vault is encrypted with AES-256-GCM using a random key. That key is wrapped with your passphrase (PBKDF2-SHA256, 310,000 rounds).
- The encrypted vault is stored in Telegram Cloud Storage, tied to your account and this bot, so it syncs between your devices. Outside Telegram it falls back to the browser's storage.
- Biometric unlock stores the vault key in the device's secure storage via Telegram.
- **The passphrase can't be recovered.** Export a backup and keep it in Saved Messages.

## Limits

- Counter-based (HOTP) codes aren't supported. Almost every site uses time-based codes.
- Camera scanning needs Telegram on a phone. On desktop, use a screenshot.
- Telegram Cloud Storage holds about 1,000 accounts, far more than anyone needs.
