import { subscribe } from "../events/bus";
import { sendMail } from "./mailer";

subscribe("user.created", (payload: any) => {
  if (!payload.userId) {
    return;
  }
  sendMail(payload.email, "welcome", { userId: payload.userId });
});
