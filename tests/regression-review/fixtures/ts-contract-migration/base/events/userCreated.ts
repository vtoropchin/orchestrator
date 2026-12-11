import { publish } from "./bus";

export interface UserCreatedPayload {
  userId: number;
  email: string;
}

export function emitUserCreated(id: number, email: string): void {
  const payload: UserCreatedPayload = { userId: id, email };
  publish("user.created", payload);
}
