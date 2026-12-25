"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handlerValidateChirp = handlerValidateChirp;
const customErrors_js_1 = require("../errors/customErrors.js");
const profane = [
    "kerfuffle",
    "sharbert",
    "fornax"
];
function handlerValidateChirp(req, res) {
    const body = req.body;
    if (body.body.length > 140) {
        throw new customErrors_js_1.BadRequestError("Chirp is too long. Max length is 140");
    }
    const chipArr = body.body.split(" ");
    const splitChirp = chipArr.map(c => {
        return profane.includes(c.toLowerCase()) ? "****" : c;
    });
    const cleanedBody = splitChirp.join(" ");
    return res.status(200).send(JSON.stringify({
        cleanedBody
    }));
}
