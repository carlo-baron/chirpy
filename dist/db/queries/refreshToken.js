import { and, eq, isNull } from "drizzle-orm";
import { db } from "../index.js";
import { refreshTokens } from "../schema.js";
export async function createRefreshToken(refreshToken) {
    const [newToken] = await db
        .insert(refreshTokens)
        .values(refreshToken)
        .returning();
    return newToken;
}
export async function getRefreshToken(token) {
    const [refreshToken] = await db
        .select()
        .from(refreshTokens)
        .where(eq(refreshTokens.token, token));
    return refreshToken;
}
export async function revokeRefreshToken(token) {
    const [refreshToken] = await db
        .update(refreshTokens)
        .set({ revokedAt: new Date() })
        .where(and(eq(refreshTokens.token, token), isNull(refreshTokens.revokedAt)))
        .returning();
    return refreshToken;
}
