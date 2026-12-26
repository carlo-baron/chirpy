import { BadRequestError, ForbiddenError, NotFoundError, UnauthorizedError } from "../errors/customErrors.js";
export function errorHandler(err, req, res, next) {
    if (err instanceof BadRequestError) {
        return res.status(400).json({
            error: err.message
        });
    }
    else if (err instanceof NotFoundError) {
        return res.status(404).json({
            error: err.message
        });
    }
    else if (err instanceof UnauthorizedError) {
        return res.status(401).json({
            error: err.message
        });
    }
    else if (err instanceof ForbiddenError) {
        return res.status(403).json({
            error: err.message
        });
    }
    return res.status(500).json({
        error: "Something went wrong on our end",
    });
}
