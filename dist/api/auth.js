import { getUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash, makeJWT } from "../auth.js";
import { respondWithJSON } from "./json.js";
import { UserNotAuthenticatedError } from "./errors.js";
import { config } from "../config.js";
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
    const expiration = parseJWTExpiration(params.expiresInSeconds);
    const token = makeJWT(user.id, expiration, config.secret);
    respondWithJSON(res, 200, {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        token
    });
}
