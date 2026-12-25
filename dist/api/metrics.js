"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handlerMetrics = handlerMetrics;
exports.handlerResetMetrics = handlerResetMetrics;
const config_js_1 = require("../config.js");
function handlerMetrics(req, res) {
    res.set("Content-Type", "text/html; charset=utf-8");
    return res
        .status(200)
        .send(`<html>
<body>
<h1>Welcome, Chirpy Admin</h1>
<p>Chirpy has been visited ${config_js_1.config.fileServerHits} times!</p>
</body>
</html>`);
}
function handlerResetMetrics(req, res) {
    config_js_1.config.fileServerHits = 0;
    return res.status(200).send("OK");
}
