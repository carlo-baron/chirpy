import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { NewUser, User, users } from "../schema.js";

export async function createUser(user: NewUser) {
  const [result] = await db
    .insert(users)
    .values(user)
    .onConflictDoNothing()
    .returning();
  return result;
}

export async function reset() {
  await db.delete(users);
}

export async function getUserByEmail(email: string) {
  const [result] = await db.select().from(users).where(eq(users.email, email));
  return result;
}

export type UpdateUser = Pick<User, "id" | "email" | "hashedPassword">;

export async function updatePassword(user: UpdateUser){
	const [updatedUser] = await db
	.update(users)
	.set({ email: user.email, hashedPassword: user.hashedPassword })
	.where(eq(users.id, user.id))
	.returning();

	return updatedUser;
}

export async function upgradeUser(id: string){
	const [ upgraded ] = await db
	.update(users)
	.set({ isChirpyRed: true })
	.where(eq(users.id, id))
	.returning();

	return upgraded;
}
