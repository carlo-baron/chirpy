import { Request, Response } from "express";
import { config } from "../config.js";

export function handlerMetrics(req: Request, res: Response){
	res.set("Content-Type", "text/html; charset=utf-8")

	return res
		.status(200)
		.send(
		`<html>
<body>
<h1>Welcome, Chirpy Admin</h1>
<p>Chirpy has been visited ${config.fileServerHits} times!</p>
</body>
</html>`
	);
}

export function handlerResetMetrics(req: Request, res: Response){
	config.fileServerHits = 0;
	return res.status(200).send("OK");
}
