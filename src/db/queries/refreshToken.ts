import { db } from "../index.js";
import { refreshTokens, type RefreshToken } from "../schema.js";

export async function createRefreshToken(refreshToken: RefreshToken){
	const [newToken] = await db
	.insert(refreshTokens)
	.values(refreshToken)
	.returning();

	return newToken;
}
