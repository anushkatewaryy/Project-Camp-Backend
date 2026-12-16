import express from "express"
import cors from "cors"

const app = express ()

//cors configurations

app.use(cors({
    origin : process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials : true,
    methods : ["GET", "POST", "PATCH", "DELETE", "OPTIONS", "PUT"],
    allowedHeaders : ["Authorization", "Content-Type"]
}))

//basic configurations
app.use(express.json({limit : "16kb"})) //express.json() checks incoming requests whose Content-Type header matches JSON (such as application/json), parses the JSON text, and attaches the resulting object to req.body
app.use(express.urlencoded({extended : true, limit : "16kb"})) // Parse URL-encoded form data (extended: true supports nested objects/arrays) up to 16kb
app.use(express.static("public")) // Serve static files from ./public; if no matching file exists, pass control (next) to later routes

app.get('/', (req, res) => {
    res.send("hello worldd")
})

export default app;