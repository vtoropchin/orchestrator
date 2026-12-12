import { publish } from "./bus";

export interface UserCreatedPayload {
  id: number;
  email: string;
}

export function emitUserCreated(id: number, email: string): void {
  const payload: UserCreatedPayload = { id, email };
  publish("user.created", payload);
}
