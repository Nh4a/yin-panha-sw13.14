require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");
const API_URL = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;

const sendMultipleOneImage = async (chatId, imagePaths) => {
  try {
    const form = new FormData();
    form.append("chat_id", chatId);
    const media = [];
    imagePaths.forEach((image, index) => {
      const fileName = `photo${index}`;
      media.push({
        type: "photo",
        media: `attach://${fileName}`,
      });
      form.append(fileName, fs.createReadStream(image));
    });

    form.append("media", JSON.stringify(media));
    const response = await axios.post(API_URL + "/sendMediaGroup", form, {
      header: form.getHeaders(),
    });
    console.log(response.data);
    console.log("Multple image send successfully");
  } catch (error) {
    console.log("send multiple image error ", error);
  }
};
const listImage = [
  path.join(__dirname, "photos", "1.jpg"),
  path.join(__dirname, "photos", "2.jpg"),
  path.join(__dirname, "photos", "3.jpg"),
];
sendMultipleOneImage(process.env.CHAT_ID, listImage);
