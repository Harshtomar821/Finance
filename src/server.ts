import { app } from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./lib/mongoose";

async function bootstrap() {
  try {
    // DB connect
    await connectDatabase();
    console.log("DB connected");

  } catch (err) {
    console.error("DB connection failed", err);
  }

  // PORT fix (Railway compatible)
  const port: number = Number(process.env.PORT) || env.PORT || 3000;

  // Server start
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
  });
}

// bootstrap call
bootstrap().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});