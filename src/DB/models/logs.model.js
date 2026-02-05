import {db} from "../db.connection.js"

export const LogsModel = await db.createCollection("logs" , {capped:true, size:10})





