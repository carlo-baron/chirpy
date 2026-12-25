"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const customErrors_js_1 = require("../errors/customErrors.js");
function errorHandler(err, req, res, next) {
    if (err instanceof customErrors_js_1.BadRequestError) {
        return res.status(400).json({
            error: err.message
        });
    }
    return res.status(500).json({
        error: "Something went wrong on our end",
    });
}
