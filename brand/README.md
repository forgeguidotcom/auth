# Authenticator brand kit

## Logos (`logos/`)
Five original concepts, each as SVG (vector, edit freely) and 1024×1024 PNG.
Telegram crops profile photos to a circle, so every logo keeps its mark inside the circle.

| File | Idea |
|---|---|
| `logo-key` | A key whose head is a countdown clock: time-based codes |
| `logo-bubble` | A chat bubble with a padlock: security inside Telegram |
| `logo-ring` | The "2FA" countdown ring on the onboarding navy-to-blue gradient |
| `logo-shield` | Shield with a keyhole: classic security |
| `logo-digits` | A code card with a progress bar: the app's own UI |

### Duck logos (`logos/duck/`)
Bot profile pictures. Each is an emblem where the duck is part of the drawing, not a sticker on a background.
Every logo comes in two sizes: `-640.png` to upload to BotFather and `-1024.png` for anything else.
`preview.png` shows all six as avatars and in a Telegram chat list, in light and dark.

| File | Idea |
|---|---|
| `duck-agent` | Bouncer duck in a suit holding a chat-bubble sign that says "2FA" |
| `duck-bubble` | Sunglasses duck hiding behind a giant Telegram bubble with "2FA" |
| `duck-lock` | Duck sitting inside a padlock's shackle |
| `duck-vault` | Duck peeking out of a half-open vault full of gold coins |
| `duck-shield` | Duck breaking out of a shield, with a "2FA" ribbon |
| `duck-badge` | Spy duck on an esports-style badge with an "AUTH" ribbon |

## Where each image goes in @BotFather
- **Bot profile photo**: `/mybots › your bot › Edit Bot › Edit Botpic` → a `logos/duck/*-640.png` (or any `logos/*.png`)
- **"What can this bot do?" picture**: `Edit Bot › Edit Description Picture` → `botfather/bot-description.png` (640×360)
- **Mini App photo**: `/newapp` (or `/editapp`) → `botfather/miniapp-cover.png` (640×360)
- The `@2x` versions are the same images at double resolution for anywhere else.

## Promo (`promo/`)
- `promo-1…6` (1080×1350): posts for a channel, Telegram Apps Center screenshots, or social media
- `banner.png` (1280×640): channel or GitHub header

The screenshots in the promo images are real captures of the app.
The Utya stickers are the ones you supplied. They're Telegram's character, so keep them for in-app and community use.
For an official listing (like the Telegram Apps Center), use one of the original logos as the main brand mark.
