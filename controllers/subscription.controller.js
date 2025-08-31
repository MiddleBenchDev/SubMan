import { SERVER_URL } from "../config/env.js"
import { workflowClient } from "../config/qstash.js"
import Subscription from "../models/subscription.model.js"

export const getAllSubscriptions = async (req, res, next) => {
    try {
        const subscriptions = await Subscription.find()

        return res.status(200).json({
            success: true,
            message: 'All subscriptions fetched successfully!',
            data: subscriptions
        })

    } catch (error) {
        next(error)
    }
}

export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ...req.body,
            user: req.user._id
        })

        const { workflowRunId } = await workflowClient.trigger({
            url: `${SERVER_URL}/v1/workflows/subscription/reminder`,
            body: {
                subscriptionId: subscription.id
            },
            headers: {
                "content-type": 'application/json'
            },
            retries: 0
        })

        return res.status(201).json({
            success: true,
            message: "Subscription created successfully!",
            data: { subscription, /* workflowRunId */ }
        })
    } catch (error) {
        next(error)
    }
}

export const getSubscriptionDetail = async (req, res, next) => {
    try {
        if (!req.params.id) {
            const error = new Error("Missing required parameter!")
            throw error
        }

        const subscription = await Subscription.findById(req.params.id)

        return res.status(200).json({
            success: true,
            message: "Subscription data fetched successfully!",
            data: subscription
        })
    } catch (error) {
        next(error)
    }
}

export const updateSubscription = async (req, res, next) => {
    try {
        if (!req.params.id) {
            const error = new Error("Missing required parameter!")
            throw error
        }

        if (Object.keys(req.body)?.length == 0) {
            const error = new Error("Payload Error!")
            error.status = 422
            throw error
        }

        const updatedSubscription = await Subscription.findByIdAndUpdate(
            req.params.id, {
            name: req.body.name,
            currency: req.body.currency,
            price: req.body.price,
            paymentMethod: req.body.paymentMethod,
            frequency: req.body.frequency,
            category: req.body.category
        }, { new: true })

        return res.status(200).json({
            success: true,
            message: "Subscription updated successfully!",
            data: updatedSubscription
        })
    } catch (error) {
        next(error)
    }
}

export const deleteSubscription = async (req, res, next) => {
    try {
        if (!req.params.id) {
            const error = new Error("Missing required parameter!")
            throw error
        }

        const isDeleted = await Subscription.findByIdAndDelete(req.params.id)

        if (!isDeleted) {
            return res.status(404).json({
                success: false,
                message: "Subscription id not found",
                data: {
                    isDeleted
                }
            })
        }

        return res.status(200).json({
            success: true,
            message: "Subscription deleted successfully",
            data: {
                isDeleted
            }
        })

    } catch (error) {
        next(error)
    }
}

export const getUserSubscriptions = async (req, res, next) => {
    try {
        if (req.user.id === req.params.id) {
            const error = new Error("Unauthorized action!")
            error.status = 401
            throw error
        }

        const subscription = await Subscription.find({ user: req.params.id })

        return res.status(200).json({
            success: true,
            message: 'User subscriptions fetched successfully!',
            data: subscription
        })
    } catch (error) {
        next(error)
    }
}