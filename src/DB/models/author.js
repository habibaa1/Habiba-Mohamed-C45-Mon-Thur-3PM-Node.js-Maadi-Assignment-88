import {db} from "../db.connection.js"

export const AuthorModel = await db.createCollection("author")