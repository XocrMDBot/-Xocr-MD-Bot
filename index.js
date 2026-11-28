
import { Telegraf } from "telegraf";

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN is missing. Set it in hosting environment variables.");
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

bot.launch();

console.log("Xocr-MD Bot is running.");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
