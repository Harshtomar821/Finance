"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const mongoose_1 = require("./lib/mongoose");
async function bootstrap() {
    try {
        // DB connect
        await (0, mongoose_1.connectDatabase)();
        console.log("DB connected");
    }
    catch (err) {
        console.error("DB connection failed", err);
    }
    // PORT fix (Railway compatible)
    const port = Number(process.env.PORT) || env_1.env.PORT || 3000;
    // Server start
    app_1.app.listen(port, "0.0.0.0", () => {
        console.log(`Server running on port ${port}`);
    });
}
// bootstrap call
bootstrap().catch((error) => {
    console.error("Failed to start server", error);
    process.exit(1);
});
