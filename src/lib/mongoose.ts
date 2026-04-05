import mongoose from "mongoose";
import { env } from "../config/env";

let isConnected = false;

export async function connectDatabase(): Promise<void> {
  if (isConnected) {
    return;
  }

  await mongoose.connect(env.DATABASE_URL);
  isConnected = true;
}
