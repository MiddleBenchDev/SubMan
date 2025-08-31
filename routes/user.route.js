import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const userRouter = Router()

userRouter.get('/', getUsers)

userRouter.get('/:id', authorize, getUser)

userRouter.post('/', (req, res) => {
    res.json({message: "add new user"})
})

userRouter.put('/:id', (req, res) => {
    res.json({message: "Update user"})
})

userRouter.delete("/:id", (req, res) => {
    res.json({message: "delete user"})
})

export default userRouter