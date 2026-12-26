import { db } from "../index.js";
import { refreshTokens } from "../schema.js";
export async function createRefreshToken(refreshToken) {
    const [newToken] = await db
        .insert(refreshTokens)
        .values(refreshToken)
        .returning();
    return newToken;
}
