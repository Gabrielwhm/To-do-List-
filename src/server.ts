import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import router from "./router/main.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(router)

app.listen(process.env.PORT, () => { console.log(`Server running:  http://localhost:${process.env.PORT}`) })