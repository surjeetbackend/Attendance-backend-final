const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
    {
        companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Company"
        },

        planId: {
            type: mongoose.Schema.Types.ObjectId
        },

        planName: {
            type: String
        },

        billingCycle: {
            type: String
        },

        purchasedSeats: {
            type: Number
        },

        startDate: {
            type: Date
        },

        endDate: {
            type: Date
        },

        status: {
            type: String
        },

        paymentStatus: {
            type: String
        },

        pricingSnapshot: {
            type: mongoose.Schema.Types.Mixed
        },

        createdAt: {
            type: Date
        },

        updatedAt: {
            type: Date
        }
    },
    {
        collection: "subscriptions",
        autoCreate: false,
        autoIndex: false
    }
);

module.exports = mongoose.model(
    "Subscription",
    subscriptionSchema
);
