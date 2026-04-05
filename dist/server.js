"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const mongoose_1 = require("./lib/mongoose");
async function bootstrap() {
    await (0, mongoose_1.connectDatabase)();
    app_1.app.listen(env_1.env.PORT, () => {
        console.log(`Server running on http://localhost:${env_1.env.PORT}`);
    });
}
bootstrap().catch((error) => {
    console.error("Failed to start server", error);
    process.exit(1);
});
