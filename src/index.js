import dotenv from "dotenv"

dotenv.config({
    path: "./.env"
})

const { default: connectDB } = await import("./db/index.js")
const { app } = await import("./app.js")

connectDB()
    .then(() => {
        app.on("error", (error) => {
            console.log("ERRR: ", error)
            throw error
        })

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running at port : ${process.env.PORT || 8000}`)
        })
    })
    .catch((err) => {
        console.log("MONGO db connection failed !!! ", err)
    })