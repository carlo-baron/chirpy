"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handlerReadiness = void 0;
const handlerReadiness = (req, res) => {
    res.set({
        "Content-Type": "text/plain; charset=utf-8",
    });
    res.status(200).send("OK");
};
exports.handlerReadiness = handlerReadiness;
