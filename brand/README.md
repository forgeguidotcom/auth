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
Bot profile pictures (1024×1024) built from your Utya stickers on the app's night background.
`duck-2fa-sign` stays readable even at chat-list size. `preview.png` shows all five as Telegram avatars.

| File | Idea |
|---|---|
| `duck-2fa-sign` | Duck in a suit holding a "2FA" sign |
| `duck-cool-ring` | Sunglasses duck inside the countdown ring, with a lock badge |
| `duck-safe` | Duck next to a safe, PIN boxes filled in |
| `duck-spy` | Secret-agent duck with a key badge |
| `duck-monocle` | Duck with a monocle and a shield badge |

## Where each image goes in @BotFather
- **Bot profile photo**: `/mybots › your bot › Edit Bot › Edit Botpic` → any `logos/*.png`
- **"What can this bot do?" picture**: `Edit Bot › Edit Description Picture` → `botfather/bot-description.png` (640×360)
- **Mini App photo**: `/newapp` (or `/editapp`) → `botfather/miniapp-cover.png` (640×360)
- The `@2x` versions are the same images at double resolution for anywhere else.

## Promo (`promo/`)
- `promo-1…6` (1080×1350): posts for a channel, Telegram Apps Center screenshots, or social media
- `banner.png` (1280×640): channel or GitHub header

The screenshots in the promo images are real captures of the app.
The Utya stickers are the ones you supplied. They're Telegram's character, so keep them for in-app and community use.
For an official listing (like the Telegram Apps Center), use one of the original logos as the main brand mark.
