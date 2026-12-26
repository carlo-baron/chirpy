import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { users } from "../schema.js";
import { NotFoundError, UnauthorizedError } from "../../errors/customErrors.js";
import { checkPasswordHash } from "../../api/auth.js";
export async function login(email, password) {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    if (!user) {
        throw new NotFoundError("User not found");
    }
    const isCorrectPassword = await checkPasswordHash(user.hashedPassword, password);
    if (!isCorrectPassword) {
        throw new UnauthorizedError("Incorrect email or password");
    }
    return user;
}
