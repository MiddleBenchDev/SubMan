import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import { createSubscription, deleteSubscription, getAllSubscriptions, getSubscriptionDetail, getUserSubscriptions, updateSubscription } from "../controllers/subscription.controller.js";

const subscriptionRouter = Router()

subscriptionRouter.get('/', authorize, getAllSubscriptions)

subscriptionRouter.get('/:id', authorize, getSubscriptionDetail)

subscriptionRouter.post('/', authorize, createSubscription)

subscriptionRouter.put('/:id', authorize, updateSubscription)

subscriptionRouter.delete('/:id', authorize, deleteSubscription)

subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions)

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.json({ message: "cancel subscription" })
})
subscriptionRouter.get('/upcoming', (req, res) => {
    res.json({ message: "view upcoming subscription" })
})

export default subscriptionRouter