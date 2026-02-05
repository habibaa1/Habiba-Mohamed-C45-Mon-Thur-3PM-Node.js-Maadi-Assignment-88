import {MongoClient} from "mongodb"
import {DB_HOST , DB_NAME} from "../../config/env.services.js"

const client = new MongoClient(DB_HOST , { serverSelectionTimeoutMS: 5000 })

export const connectDB  = async ()=>{
    try {
        await client.connect()
        console.log("DB succssfully connected");         
    } catch (error) {
        console.log(`failed to connect on DB ❌ ${error}`);
        
    }
}
export const db = client.db(DB_NAME);