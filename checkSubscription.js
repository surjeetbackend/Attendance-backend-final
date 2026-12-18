const Subscription = require("./model/Subscription");

const checkSubscription = async (req, res, next) => {
    try {
        const companyId =
            req.companyId || req.user?.companyId;

        if (!companyId) {
            return res.status(401).json({
                success: false,
                message: "Company authentication required"
            });
        }

        const now = new Date();

        const subscription = await Subscription.findOne({
            companyId,

            status: {
                $in: ["active", "expiring"]
            },

            paymentStatus: "paid",

            startDate: {
                $lte: now
            },

            endDate: {
                $gt: now
            }
        }).sort({
            startDate: -1,
            createdAt: -1
        });

        if (!subscription) {
            return res.status(403).json({
                success: false,
                code: "SUBSCRIPTION_REQUIRED",

                message:
                    "Your subscription has expired or is unavailable. Please renew your plan.",

                subscriptionRequired: true,
                accessAllowed: false
            });
        }

        req.subscription = subscription;

        next();

    } catch (error) {

        console.error(
            "Subscription Check Error:",
            error.message
        );

        return res.status(500).json({
            success: false,
            message: "Unable to verify subscription"
        });
    }
};

module.exports = checkSubscription;
