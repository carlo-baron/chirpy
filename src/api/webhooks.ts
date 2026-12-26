import { Request, Response } from "express";
import { upgradeUser } from "../db/queries/users.js";
import { NotFoundError, UserNotAuthenticatedError } from "./errors.js";
import { getAPIKey } from "../auth.js";
import { config } from "../config.js";

export async function webhookPolka(req: Request, res: Response){
	const { event, data } = req.body;

	const apiKey = getAPIKey(req);
	if(apiKey !== config.api.polka) throw new UserNotAuthenticatedError("Service authentication failed");

	if(event !== "user.upgraded"){
		return res.status(204).end();
	}

	const upgraded = await upgradeUser(data.userId);

	if(!upgraded){
		throw new NotFoundError("User not found");
	}

	return res.status(204).end();
}
