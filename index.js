
import { Telegraf } from "telegraf";

const token = process.env.BOT_TOKEN;
const renderUrl = process.env.RENDER_EXTERNAL_URL;
const port = Number(process.env.PORT || 10000);

if (!token) {
  throw new Error("BOT_TOKEN is missing.");
}

if (!renderUrl) {
  throw new Error("RENDER_EXTERNAL_URL is missing.");
}

const bot = new Telegraf(token);

bot.start((ctx) => {
  ctx.reply(
    "👋 Welcome to Xocr-MD Bot!\n\n" +
    "Your multi-user bot project is starting.\n\n" +
    "Send /help to see available commands."
  );
});

bot.help((ctx) => {
  ctx.reply(
    "🤖 XOCR-MD BOT\n\n" +
    "/start - Start the bot\n" +
    "/menu - Show the menu\n" +
    "/status - Check bot status\n" +
    "/about - About Xocr-MD"
  );
});

bot.command("menu", (ctx) => {
  ctx.reply("👑 Welcome to the Xocr-MD menu!");
});

bot.command("status", (ctx) => {
  ctx.reply("✅ Xocr-MD Telegram engine is online.");
});

bot.command("about", (ctx) => {
  ctx.reply("Xocr-MD Bot is a multi-user bot project.");
});

const domain = new URL(renderUrl).hostname;

bot.launch({
  webhook: {
    domain,
    port,
    hookPath: "/telegram-webhook"
  }
});

console.log("Xocr-MD Bot is running.");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
