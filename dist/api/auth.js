import { getUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash, getBearerToken, makeJWT, makeRefreshToken } from "../auth.js";
import { respondWithJSON } from "./json.js";
import { UserNotAuthenticatedError } from "./errors.js";
import { config } from "../config.js";
import { createRefreshToken, getRefreshToken, revokeRefreshToken } from "../db/queries/refreshToken.js";
function parseJWTExpiration(expiration) {
    const defaultExpiration = 60 * 60;
    if (!expiration)
        return defaultExpiration;
    if (expiration > defaultExpiration)
        return defaultExpiration;
    return expiration;
}
export async function handlerLogin(req, res) {
    const params = req.body;
    const user = await getUserByEmail(params.email);
    if (!user) {
        throw new UserNotAuthenticatedError("incorrect email or password");
    }
    const matching = await checkPasswordHash(params.password, user.hashedPassword);
    if (!matching) {
        throw new UserNotAuthenticatedError("incorrect email or password");
    }
    const expiration = parseJWTExpiration(60 * 60);
    const accessToken = makeJWT(user.id, expiration, config.secret);
    const refreshToken = makeRefreshToken();
    const expiresAt = new Date();
    expiresAt.setDate(new Date().getDate() + 60);
    const payload = {
        token: refreshToken,
        userId: user.id,
        expiresAt
    };
    await createRefreshToken(payload);
    respondWithJSON(res, 200, {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        isChirpyRed: user.isChirpyRed,
        token: accessToken,
        refreshToken
    });
}
export async function handlerRefresh(req, res) {
    const token = getBearerToken(req);
    if (!token) {
        throw new UserNotAuthenticatedError("Bearer token required");
    }
    const refreshToken = await getRefreshToken(token);
    if (!refreshToken) {
        throw new UserNotAuthenticatedError("Refresh token not found");
    }
    if (refreshToken.expiresAt < new Date() || refreshToken.revokedAt != null) {
        throw new UserNotAuthenticatedError("The refresh token is already expired");
    }
    const accessToken = makeJWT(refreshToken.userId, 60 * 60, config.secret);
    return res.status(200).json({ token: accessToken });
}
export async function handlerRevoke(req, res) {
    const token = getBearerToken(req);
    if (!token) {
        throw new UserNotAuthenticatedError("Bearer token required");
    }
    await revokeRefreshToken(token);
    return res.status(204).end();
}
