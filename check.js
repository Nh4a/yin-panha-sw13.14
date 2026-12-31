require("dotenv").config();

const axios = require("axios");

//check env file .env correct
if (process.env.CHAT_ID || process.env.BOT_TOKEN) {
  console.error("File env loaded CHAT_ID and BOT_TOKEN is load successfully");
  console.error("CHAT_ID ", process.env.CHAT_ID.slice(-6));
  console.error("BOT_TOKEN ", process.env.BOT_TOKEN.slice(-20));
} else {
  console.error("Error loading env file .env, please check your .env file");
}

// create function getTelegrambot() -> access bot username
const getTelegrambot = async () => {
  try {

    const product_id = 1,
      product_name = "coca",
      product_price = 0.2,
      product_quantity = 2,
      product_description = "Add coca cola",
      product_created_at = "05-12-2026";
    const amount = product_price * product_quantity;
    const format_id = product_id.toString().padStart(3, 0);
    const usDola = new Intl.NumberFormat("en-us", {
      currency: "USD",
      style: "currency",
    });
    const message = `
    <b>========= PRODUCT INFORMATION =========</b>
      1, PRODUCT ID   : ${format_id}
      2, PRODUCT NAME : <b>${product_name}</b>
      3, PRICE        : <u>${usDola.format(product_price)}</u>
      4, QUANTITY     : <s>${product_quantity} Units</s>
      8, AMOUNT       : <i>${usDola.format(amount)}</i>
      5, DESCRIPTION  : <a href="https://www.coca-cola.com/">${product_description}</a>
      6, CREATED AT   : <code>${product_created_at}</code>

      <b>
        <i>=========== END OF PRODUCT ===========</i>
      </b>
    `;
    await axios.post(
    `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.CHAT_ID,
        parse_mode: "HTML",
        text: message,
      },
    );

    if (response.data.ok) {
      console.log("Node.js connected to Telegram bot successfully");
      console.log("Bot username: ", response.data.result.username);
    }
  } catch (error) {
    console.error("Error getTelegrambot: ", error.message);
  }
};

getTelegrambot();
 

 