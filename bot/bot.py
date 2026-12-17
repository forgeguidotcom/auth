"""
Telegram bot that opens the Authenticator mini app.
The bot never sees your 2FA keys: they are encrypted inside the mini app.

    pip install -r requirements.txt
    export BOT_TOKEN="123456:ABC..."                  # from @BotFather
    export WEBAPP_URL="https://you.github.io/authenticator/"   # where the app folder is hosted (HTTPS)
    python bot.py
"""
import os

from telegram import (
    BotCommand,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    MenuButtonWebApp,
    Update,
    WebAppInfo,
)
from telegram.ext import Application, CommandHandler, ContextTypes

BOT_TOKEN = os.environ["BOT_TOKEN"]
WEBAPP_URL = os.environ["WEBAPP_URL"]

OPEN = InlineKeyboardMarkup(
    [[InlineKeyboardButton("Open Authenticator", web_app=WebAppInfo(url=WEBAPP_URL))]]
)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "<b>Authenticator</b>\n\n"
        "Your 2FA codes, right inside Telegram. Like Google or Microsoft Authenticator.\n\n"
        "• Scan a QR code, paste a screenshot, or type a setup key\n"
        "• Import everything from Google Authenticator in one scan\n"
        "• Encrypted with your passphrase, synced across your devices\n\n"
        "Tap the button to open it.",
        parse_mode="HTML",
        reply_markup=OPEN,
    )


async def help_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "• Tap a code to copy it\n"
        "• Long-press an account to favorite, edit, move or delete it\n"
        "• Security tab shows what to improve\n"
        "• Your passphrase can't be recovered. Export a backup from your profile.",
        reply_markup=OPEN,
    )


async def post_init(app: Application) -> None:
    await app.bot.set_chat_menu_button(
        menu_button=MenuButtonWebApp(text="Open", web_app=WebAppInfo(url=WEBAPP_URL))
    )
    await app.bot.set_my_commands(
        [BotCommand("start", "Open Authenticator"), BotCommand("help", "How it works")]
    )
    await app.bot.set_my_short_description("Your 2FA codes, right inside Telegram.")


def main() -> None:
    app = Application.builder().token(BOT_TOKEN).post_init(post_init).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_cmd))
    app.run_polling()


if __name__ == "__main__":
    main()
