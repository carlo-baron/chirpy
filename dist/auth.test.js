import { describe, it, expect, beforeAll } from "vitest";
import { hashPassword, checkPasswordHash, makeJWT, validateJWT, extractBearerToken } from "./auth.js";
import { BadRequestError, InvalidTokenError } from "./api/errors.js";
describe("Password Hashing", () => {
    const password1 = "correctPassword123!";
    const password2 = "anotherPassword456!";
    let hash1;
    let hash2;
    beforeAll(async () => {
        hash1 = await hashPassword(password1);
        hash2 = await hashPassword(password2);
    });
    it("should return true for the correct password", async () => {
        const result = await checkPasswordHash(password1, hash1);
        expect(result).toBe(true);
    });
});
describe("JWT", () => {
    const user = "user123";
    const secret = "mysecret";
    it("should create a JWT token", () => {
        const token = makeJWT(user, 60, secret);
        expect(token).toBeTypeOf("string");
    });
    it("should return the userId if the token is valid", () => {
        const token = makeJWT(user, 60, secret);
        const result = validateJWT(token, secret);
        expect(result).toBe(user);
    });
    it("should reject an expired token", () => {
        const token = makeJWT(user, -60, secret);
        expect(() => validateJWT(token, secret)).toThrow(InvalidTokenError);
    });
    it("should reject a token signed with the wrong secret", () => {
        const token = makeJWT(user, 60, secret);
        expect(() => validateJWT(token, "wrongsecret")).toThrow(InvalidTokenError);
    });
    it("should return the token from the Bearer", () => {
        const token = makeJWT(user, 60, secret);
        const bearer = `Bearer ${token}`;
        const extracted = extractBearerToken(bearer);
        expect(extracted).toBe(token);
    });
    it("should reject empty bearer token string", () => {
        const token = makeJWT(user, 60, secret);
        expect(() => extractBearerToken(undefined)).toThrow(BadRequestError);
    });
    it("should reject invalid bearer token string", () => {
        const token = makeJWT(user, 60, secret);
        const bearer = `${token}`;
        expect(() => extractBearerToken(bearer)).toThrow(BadRequestError);
    });
});
