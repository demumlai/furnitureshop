import express from "express";
import mongoose from "mongoose";
import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_DB}.jwrgzlv.mongodb.net/${process.env.MONGO_COLLECTION}?retryWrites=true`;

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Configure SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Test route
app.post("/send-email", async (req, res) => {
  try {
    const { to, subject, text } = req.body;

    const msg = {
      to,
      from: process.env.SENDER_EMAIL, // must be verified in SendGrid
      subject,
      text,
    };

    await sgMail.send(msg);
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});

mongoose
  .connect(MONGODB_URI)
  .then(() => app.listen(port || 3000))
  .catch((err) => console.log(err));
