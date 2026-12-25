import { Request, Response } from "express";
import { BadRequestError } from "../errors/customErrors.js";

const profane = [
	"kerfuffle",
	"sharbert",
	"fornax"
]

type Body = {
	body: string;
}

export function handlerValidateChirp(req: Request, res: Response){
	const body = req.body as Body;
	if(body.body.length > 140){
		throw new BadRequestError("Chirp is too long. Max length is 140");
	}

	const chipArr = body.body.split(" ");
	const splitChirp = chipArr.map(c => {
		return profane.includes(c.toLowerCase()) ? "****" : c;
	})

	const cleanedBody = splitChirp.join(" ");

	return res.status(200).send(JSON.stringify({
		cleanedBody
	}));
}
