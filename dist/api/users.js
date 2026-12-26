import { createUser, updatePassword } from "../db/queries/users.js";
import { BadRequestError, UserNotAuthenticatedError } from "./errors.js";
import { respondWithJSON } from "./json.js";
import { getBearerToken, hashPassword, validateJWT } from "../auth.js";
import { config } from "../config.js";
export async function handlerUsersCreate(req, res) {
    const params = req.body;
    if (!params.password || !params.email) {
        throw new BadRequestError("Missing required fields");
    }
    const hashedPassword = await hashPassword(params.password);
    const user = await createUser({
        email: params.email,
        hashedPassword,
    });
    if (!user) {
        throw new Error("Could not create user");
    }
    respondWithJSON(res, 201, {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        isChirpyRed: user.isChirpyRed
    });
}
export async function handlerUpdateUser(req, res) {
    const token = getBearerToken(req);
    if (!token) {
        throw new UserNotAuthenticatedError("Bearer token required");
    }
    const userId = validateJWT(token, config.secret);
    const { email, password } = req.body;
    if (!email || !password || typeof email !== "string" || typeof password !== "string") {
        throw new BadRequestError("Invalid body");
    }
    const hashedPassword = await hashPassword(password);
    const payload = {
        id: userId,
        email,
        hashedPassword
    };
    const updatedUser = await updatePassword(payload);
    if (!updatedUser)
        throw new BadRequestError("Unable to update user");
    return res.status(200).json({
        id: updatedUser.id,
        email: updatedUser.email,
        createdAt: updatedUser.createdAt,
        updatedAt: updatedUser.updatedAt,
        isChirpyRed: updatedUser.isChirpyRed
    });
}
