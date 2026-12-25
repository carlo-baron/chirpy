"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.middlewareLogResponse = middlewareLogResponse;
function middlewareLogResponse(req, res, next) {
    res.on("finish", () => {
        const statusCode = res.statusCode;
        if (statusCode !== 200) {
            console.log(`[NON-OK] ${req.method} ${req.url} - Status: ${statusCode}`);
        }
    });
    next();
}
