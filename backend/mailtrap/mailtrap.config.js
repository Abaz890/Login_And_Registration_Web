import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv";

dotenv.config({ path: "../.env" });

export const mailtrapclient = new MailtrapClient({
  token: process.env.Mailtrap_Token,
});

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Mailtrap Test",
};
