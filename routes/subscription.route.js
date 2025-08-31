import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";

const subscriptionRouter = Router()

subscriptionRouter.get('/', (req, res) => {
    res.json({ message: "all subscription" })
})

subscriptionRouter.get('/:id', (req, res) => {
    res.json({ message: "view subscription" })
})

subscriptionRouter.post('/', authorize, createSubscription)

subscriptionRouter.put('/:id', (req, res) => {
    res.json({ message: "udpate subscription" })
})

subscriptionRouter.delete('/:id', (req, res) => {
    res.json({ message: "delete subscription" })
})

subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions)

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.json({ message: "cancel subscription" })
})
subscriptionRouter.get('/upcoming', (req, res) => {
    res.json({ message: "view upcoming subscription" })
})

export default subscriptionRouter