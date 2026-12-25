"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.middlewareMetricsInc = middlewareMetricsInc;
const config_js_1 = require("../config.js");
function middlewareMetricsInc(req, res, next) {
    config_js_1.config.fileServerHits = config_js_1.config.fileServerHits + 1;
    next();
}
