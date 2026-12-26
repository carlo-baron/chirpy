import crypto from "crypto"
import argon2 from "argon2";
import jwt, { JwtPayload } from "jsonwebtoken";
import { BadRequestError, UserNotAuthenticatedError } from "./api/errors.js";
import { Request } from "express";

export async function hashPassword(password: string) {
  return argon2.hash(password);
}

export async function checkPasswordHash(password: string, hash: string) {
  if (!password) return false;
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}

type Payload = Pick<JwtPayload, 'iss' | 'iat' | 'sub' | 'exp'>

export function makeJWT(userID: string, expiresIn: number, secret: string): string{

	const iat = Math.floor(Date.now() / 1000);

	const payload: Payload = {
		iss: "chirpy",
		sub: userID,
		iat,
		exp: iat + expiresIn
	}

	const newJwt = jwt.sign(payload, secret)

	return newJwt;
}

export function validateJWT(tokenString: string, secret: string): string{
	try{
		const decoded = jwt.verify(tokenString, secret);

		return decoded.sub as string;
	}	catch{
		throw new UserNotAuthenticatedError("The token provided is invalid");
	}
}

export function extractBearerToken(authorization: string | undefined): string{
	if(authorization == null){
		throw new BadRequestError("Empty authorization header");
	}

	const split = authorization.split(" ");

	if(split[0] !== "Bearer"){
		throw new BadRequestError("Invalid bearer token");
	}

	return split[1];
}

export function getBearerToken(req: Request){
	const authorizationHeader = req.get("Authorization");

	if(!authorizationHeader) throw new UserNotAuthenticatedError("Authorization header is required");

	const token = extractBearerToken(authorizationHeader);

	return token;
}

export function makeRefreshToken(){
	return crypto.randomBytes(256).toString("hex")
}

export function getAPIKey(req: Request){
	const authorizationHeader = req.get("Authorization");

	if(!authorizationHeader) throw new UserNotAuthenticatedError("Authorization header is required");

	const token = extractApiKey(authorizationHeader);

	return token;
}

export function extractApiKey(authorization: string | undefined): string{
	if(authorization == null){
		throw new BadRequestError("Empty authorization header");
	}

	const split = authorization.split(" ");

	if(split[0] !== "ApiKey"){
		throw new BadRequestError("Invalid Api key");
	}

	return split[1];
}
