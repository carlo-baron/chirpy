import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { users } from "../schema.js";
export async function createUser(user) {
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
export async function getUserByEmail(email) {
    const [result] = await db.select().from(users).where(eq(users.email, email));
    return result;
}
export async function updatePassword(user) {
    const [updatedUser] = await db
        .update(users)
        .set({ email: user.email, hashedPassword: user.hashedPassword })
        .where(eq(users.id, user.id))
        .returning();
    return updatedUser;
}
export async function upgradeUser(id) {
    const [upgraded] = await db
        .update(users)
        .set({ isChirpyRed: true })
        .where(eq(users.id, id))
        .returning();
    return upgraded;
}
