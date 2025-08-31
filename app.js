import express from "express"
import { PORT } from "./config/env.js"
import authRouter from "./routes/auth.route.js"
import userRouter from "./routes/user.route.js"
import subscriptionRouter from "./routes/subscription.route.js"
import connectToDatabase from "./database/mongodb.js"
import errorMiddleWare from "./middlewares/error.middleware.js"
import cookieParser from "cookie-parser"
import ArcJet from "./middlewares/arcjet.middleware.js"
import workflowRouter from "./routes/workflow.route.js"

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(cookieParser())
app.use(ArcJet)

app.use("/v1/auth",authRouter)
app.use("/v1/users",userRouter)
app.use("/v1/subscriptions",subscriptionRouter)
app.use("/v1/workflows", workflowRouter)

app.use(errorMiddleWare)

app.get('/', (req, res) => {
    res.send("API is live")
})

app.listen(PORT, async () => {
    console.log(`Server running on ${PORT}`)
    console.log("Connecting to DB")
    await connectToDatabase()
})

export default app