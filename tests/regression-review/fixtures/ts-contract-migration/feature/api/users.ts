import { findUser } from "../db/users";

export interface UserResponse {
  id: number;
  fullName: string;
  email: string;
}

export async function getUser(id: number): Promise<UserResponse | null> {
  const row = await findUser(id);
  if (!row) {
    return null;
  }
  return {
    id: row.id,
    fullName: `${row.first_name} ${row.last_name}`,
    email: row.email ?? "",
  };
}
