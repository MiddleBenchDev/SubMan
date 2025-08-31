import { config } from "dotenv";

config({path: `.env.${process.env.ENV || "dev"}.local`})

export const {
    PORT, ENV, SERVER_URL, DB_URI,
    JWT_SECRET, JWT_EXPIRES_IN,
    ARCJET_KEY, ARCJET_ENV,
    QSTASH_URL, QSTASH_TOKEN,
    EMAIL_PASS, EMAIL
} = process.env