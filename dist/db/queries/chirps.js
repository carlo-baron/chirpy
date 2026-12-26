import { asc, eq, desc } from "drizzle-orm";
import { db } from "../index.js";
import { chirps } from "../schema.js";
export async function createChirp(chirp) {
    const [rows] = await db.insert(chirps).values(chirp).returning();
    return rows;
}
export async function getChirps(authorId, sort) {
    return db
        .select()
        .from(chirps)
        .where(authorId ? eq(chirps.userId, authorId) : undefined)
        .orderBy(sort === "asc" ? asc(chirps.createdAt) : desc(chirps.createdAt));
}
export async function getChirp(id) {
    const rows = await db.select().from(chirps).where(eq(chirps.id, id));
    if (rows.length === 0) {
        return;
    }
    return rows[0];
}
export async function deleteChirp(id) {
    const [deleted] = await db.delete(chirps).where(eq(chirps.id, id));
    return deleted;
}
