import aj from "../config/arcjet.js"

const ArcJet = async (req, res, next) => {
    try {
        const decision = await aj.protect(req, {requested: 1})

        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) return res.status(429).json({ success: false, message: "Rate limit exceeded!" })
            if (decision.reason.isBot()) return res.status(403).json({ success: false, message: "Bot detected!" })
            
            return req.status(403).json({ success: false, message: "Acess denied!" })
        }

        next()
    } catch (error) {
        console.log(`ArcJet Error: ${error}`)
        next(error)
    }
}

export default ArcJet