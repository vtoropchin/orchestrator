import { query } from "./pool";

export interface UserRow {
  id: number;
  first_name: string;
  last_name: string;
  email: string | null;
}

export async function findUser(id: number): Promise<UserRow | undefined> {
  const rows = await query<UserRow>("SELECT * FROM users WHERE id = $1", [id]);
  return rows[0];
}
