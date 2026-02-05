import {db} from "../db.connection.js"

export const BooksModel = await db.createCollection("books")