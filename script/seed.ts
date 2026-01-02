import "dotenv/config"
import { drizzle } from "drizzle-orm/neon-http"
import { neon } from "@neondatabase/serverless"

import * as schema from "@/db/schema";



const sql = neon(process.env.DATABASE_URL!)


const db = drizzle(sql, { schema })

const main = async () => {
    try {
        console.log("Connected to the database successfully")


        await db.delete(schema.courses);
        await db.delete(schema.userProgress)

        await db.insert(schema.courses).values([
             {
                id:1,
                title:"Spanish ",
                imageSrc:"/sp.svg"
             },
             {
                id:2,
                title:"Hungarian",
                imageSrc:"/hr.svg"
             },
             {
                id:3,
                title:"French",
                imageSrc:"/fr.svg"
             },
             {
                id:4,
                title:"English",
                imageSrc:"/np.svg"
             },
             {
                id:5,
                title:"German",
                imageSrc:"/gr.svg"
             },
        ])

        console.log("Seeding finished")

    }
    catch (err) {
        console.error(err)
        throw new Error("Failed to connect to the database")
    }

}
main()
