const express = require("express");
const router = express.Router();
const axios = require("axios");
const { parse } = require("dotenv");
const API_URL = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;

router.post("/sendMessage", async (req, res) => {
  try {
    const { userName, email, position, description } = req.body;
    console.log("User recieve dat....");
    const message = `
    ============= User Infromation =============
      1. Fullname    : <b><i>${userName}</i></b> 
      2. Email       : <s>${email}</s> 
      3. Position    : <u>${position}</u> 
      4. Description : ${description} 
      5. Open link   :<a href='https://yin-panha.vercel.app/'>Open </a> 
    `;
    const response = await axios.post(API_URL + "/sendMessage", {
      chat_id: process.env.CHAT_ID,
      text: message,
      parse_mode: "HTML",
    });
    console.log(message);
    // res.redirect("/");
  } catch (error) {
    console.error("Send message error -> ", error);
  }
});

module.exports = router;
