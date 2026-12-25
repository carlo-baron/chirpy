import { Request, Response, NextFunction } from "express";
import { BadRequestError } from "../errors/customErrors.js";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
	if(err instanceof BadRequestError){
		return res.status(400).json({
			error: err.message
		});
	}
  return res.status(500).json({
    error: "Something went wrong on our end",
  });
}
