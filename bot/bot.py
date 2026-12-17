"""
Telegram bot for the Authenticator mini app.

- /start opens the app (and handles deep links like t.me/yourbot?start=donate)
- /donate lets people tip with Telegram Stars
- /paysupport is required by Telegram for bots that accept Stars
The bot never sees anyone's 2FA keys: they are encrypted inside the mini app.

    pip install -r requirements.txt
    export BOT_TOKEN="123456:ABC..."                   # from @BotFather
    export WEBAPP_URL="https://you.github.io/auth/"    # where the app is hosted (HTTPS)
    python bot.py
"""
import os

from telegram import (
    BotCommand,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    LabeledPrice,
    MenuButtonWebApp,
    Update,
    WebAppInfo,
)
from telegram.ext import (
    Application,
    CallbackQueryHandler,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    PreCheckoutQueryHandler,
    filters,
)

BOT_TOKEN = os.environ["BOT_TOKEN"]
WEBAPP_URL = os.environ["WEBAPP_URL"]
TIPS = [50, 100, 250, 500]  # Stars


def open_button(text: str = "Open Authenticator") -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup([[InlineKeyboardButton(text, web_app=WebAppInfo(url=WEBAPP_URL))]])


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if context.args and context.args[0] == "donate":
        await donate(update, context)
        return
    await update.message.reply_text(
        "<b>Authenticator</b>\n"
        "Your 2FA codes, right inside Telegram.\n\n"
        "• Scan a QR code, paste a screenshot or type a setup key\n"
        "• Move everything from Google Authenticator in one scan\n"
        "• Emoji, photo and colour icons for every account\n"
        "• Encrypted with your passphrase, synced across your devices\n\n"
        "Tap below to open it.",
        parse_mode="HTML",
        reply_markup=open_button(),
    )


async def help_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "• Tap a code to copy it\n"
        "• Swipe left to edit or delete, swipe right to favorite\n"
        "• Long-press for more: change icon, transfer QR, select\n"
        "• Edit lets you reorder and delete several at once\n"
        "• Your passphrase can't be recovered, so export a backup from Settings",
        reply_markup=open_button(),
    )


async def donate(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    rows = [[InlineKeyboardButton(f"⭐ {n}", callback_data=f"tip:{n}") for n in TIPS[:2]],
            [InlineKeyboardButton(f"⭐ {n}", callback_data=f"tip:{n}") for n in TIPS[2:]]]
    await update.effective_message.reply_text(
        "Authenticator is free. If it saves you time, you can leave a tip in Telegram Stars. Pick an amount:",
        reply_markup=InlineKeyboardMarkup(rows),
    )


async def tip(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    q = update.callback_query
    await q.answer()
    amount = int(q.data.split(":")[1])
    await context.bot.send_invoice(
        chat_id=q.message.chat_id,
        title="Support Authenticator",
        description=f"A {amount} Star tip to keep Authenticator free and improving.",
        payload=f"tip-{amount}",
        provider_token="",          # empty for Telegram Stars
        currency="XTR",
        prices=[LabeledPrice("Tip", amount)],
    )


async def precheckout(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.pre_checkout_query.answer(ok=True)


async def paid(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    stars = update.message.successful_payment.total_amount
    await update.message.reply_text(f"Thank you for the {stars} Stars! It really helps.", reply_markup=open_button("Back to my codes"))


async def paysupport(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "Tips are voluntary and unlock nothing extra. If something went wrong with a payment, "
        "reply here with the date and amount and we'll sort it out, including a refund if needed."
    )


async def post_init(app: Application) -> None:
    await app.bot.set_chat_menu_button(menu_button=MenuButtonWebApp(text="Codes", web_app=WebAppInfo(url=WEBAPP_URL)))
    await app.bot.set_my_commands([
        BotCommand("start", "Open Authenticator"),
        BotCommand("help", "How it works"),
        BotCommand("donate", "Tip with Telegram Stars"),
        BotCommand("paysupport", "Help with a payment"),
    ])
    await app.bot.set_my_short_description("Your 2FA codes, right inside Telegram. Encrypted, synced, free.")
    await app.bot.set_my_description(
        "Authenticator keeps your two-factor codes inside Telegram, like Google or Microsoft Authenticator.\n\n"
        "Scan a QR code, paste a screenshot or import from Google Authenticator. Your keys are encrypted "
        "with your passphrase before they're saved, and sync across your devices."
    )


def main() -> None:
    app = Application.builder().token(BOT_TOKEN).post_init(post_init).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_cmd))
    app.add_handler(CommandHandler("donate", donate))
    app.add_handler(CommandHandler("paysupport", paysupport))
    app.add_handler(CallbackQueryHandler(tip, pattern=r"^tip:\d+$"))
    app.add_handler(PreCheckoutQueryHandler(precheckout))
    app.add_handler(MessageHandler(filters.SUCCESSFUL_PAYMENT, paid))
    app.run_polling()


if __name__ == "__main__":
    main()
