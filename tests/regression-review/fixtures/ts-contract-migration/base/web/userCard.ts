import type { UserResponse } from "../api/users";

export function renderUserCard(user: UserResponse): string {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return `<div class="card"><b>${initials}</b> ${user.name}</div>`;
}
