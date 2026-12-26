import type { Request, Response } from "express";

import { respondWithJSON } from "./json.js";
import { createChirp, deleteChirp, getChirp, getChirps } from "../db/queries/chirps.js";
import { BadRequestError, NotFoundError, UserForbiddenError, UserNotAuthenticatedError } from "./errors.js";
import { getBearerToken, validateJWT } from "../auth.js";
import { config } from "../config.js";

export async function handlerChirpsCreate(req: Request, res: Response) {
  type parameters = {
    body: string;
  };

  const params: parameters = req.body;

	const token = getBearerToken(req);
	const userId = validateJWT(token, config.secret);

  const cleaned = validateChirp(params.body);
  const chirp = await createChirp({ body: cleaned, userId });

  respondWithJSON(res, 201, chirp);
}

function validateChirp(body: string) {
  const maxChirpLength = 140;
  if (body.length > maxChirpLength) {
    throw new BadRequestError(
      `Chirp is too long. Max length is ${maxChirpLength}`,
    );
  }

  const badWords = ["kerfuffle", "sharbert", "fornax"];
  return getCleanedBody(body, badWords);
}

function getCleanedBody(body: string, badWords: string[]) {
  const words = body.split(" ");

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const loweredWord = word.toLowerCase();
    if (badWords.includes(loweredWord)) {
      words[i] = "****";
    }
  }

  const cleaned = words.join(" ");
  return cleaned;
}

export async function handlerChirpsRetrieve(req: Request, res: Response) {
	let authorId = "";
	const authorIdQuery = req.query.authorId;
	if(typeof authorIdQuery === "string") authorId = authorIdQuery;

	let sort = "asc";
	const sortQuery = req.query.sort;
	if(typeof sortQuery === "string"){
		if(sortQuery === "asc" || sortQuery === "desc") {
			sort = sortQuery;
		}
	}

  const chirps = await getChirps(authorId, sort);
  respondWithJSON(res, 200, chirps);
}

export async function handlerChirpsGet(req: Request, res: Response) {
  const { chirpId } = req.params;

  if (typeof chirpId !== "string" || chirpId.length === 0) {
    throw new BadRequestError("Invalid chirp ID");
  }

  const chirp = await getChirp(chirpId);
  if (!chirp) {
    throw new NotFoundError(`Chirp with chirpId: ${chirpId} not found`);
  }

  respondWithJSON(res, 200, chirp);
}

export async function handlerDeleteChirp(req: Request, res: Response){
	const token = getBearerToken(req);
	if(!token){
		throw new UserNotAuthenticatedError("Bearer token required");
	}

	const userId = validateJWT(token, config.secret);

	const { chirpId } = req.params;

  if (typeof chirpId !== "string") {
    throw new BadRequestError("Invalid chirp ID");
  }

	const chirp = await getChirp(chirpId);

	if(!chirp){
		throw new NotFoundError("Chirp not found");
	}

	if(chirp.userId !== userId){
		throw new UserForbiddenError("User is not allowed to delete this chirp");
	}

	 await deleteChirp(chirpId);

	return res.status(204).end();
}
