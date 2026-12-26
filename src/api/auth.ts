import { getUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash, makeJWT, makeRefreshToken } from "../auth.js";
import { respondWithJSON } from "./json.js";
import { UserNotAuthenticatedError } from "./errors.js";

import type { Request, Response } from "express";
import type { UserResponse } from "./users.js";
import { config } from "../config.js";
import { createRefreshToken } from "../db/queries/refreshToken.js";
import { RefreshToken } from "../db/schema.js";

function parseJWTExpiration(expiration?: number){
	const defaultExpiration = 60 * 60;
	if(!expiration) return defaultExpiration;
	if(expiration > defaultExpiration) return defaultExpiration;

	return expiration;
}

type LoginResponse = UserResponse & { token: string, refreshToken: string }

export async function handlerLogin(req: Request, res: Response) {
  type parameters = {
    password: string;
    email: string;
  };
  const params: parameters = req.body;

  const user = await getUserByEmail(params.email);
  if (!user) {
    throw new UserNotAuthenticatedError("incorrect email or password");
  }

  const matching = await checkPasswordHash(
    params.password,
    user.hashedPassword,
  );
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
	} satisfies RefreshToken;

	await createRefreshToken(payload);

  respondWithJSON(res, 200, {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
		token: accessToken,
		refreshToken
  } satisfies LoginResponse);
}
