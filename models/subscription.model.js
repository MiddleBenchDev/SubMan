import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "subscription name is missing"],
        trim: true,
        minLength: 2,
        maxLength: 1000
    },
    price: {
        type: Number,
        required: [true, 'subscription price is missing'],
        min: [0, "minimum price is 0"]
    },
    currency: {
        type: String,
        enum: ["INR", "USD", "EUR"],
        default: "INR"
    },
    frequency: {
        type: String,
        enum: ["daily", "weekly", "monthly", "yearly"]
    },
    category: {
        type: String,
        enum: ["coding", "business", "design", "content"],
        required: true
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ["active", "cancelled", "expired"],
        default: "active"
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(),
            message: "start date must be in past"
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function (value) {
                return new Date(value) > this.startDate
            },
            message: "renewal date must be greater than start date"
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    }
}, { timestamps: true })

subscriptionSchema.pre('save', function (next) {
    if(!this.renewalDate) {
        const renewalPeriods = {daily: 1, weekly: 7, monthly: 28, yearly: 365}
        this.renewalDate = new Date(this.startDate)
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency])
    }

    if(this.renewalDate < new Date()) {
        this.status = "expired"
    }

    next()
})

const Subscription = mongoose.model("Subscription", subscriptionSchema)

export default Subscription