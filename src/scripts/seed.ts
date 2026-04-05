import "dotenv/config";
import { connectDatabase } from "../lib/mongoose";
import { UserModel } from "../models/user.model";
import { FinancialRecordModel } from "../models/financialRecord.model";
import bcrypt from "bcryptjs";

async function main() {
  await connectDatabase();

  const [adminHash, analystHash, viewerHash] = await Promise.all([
    bcrypt.hash("Admin@123", 10),
    bcrypt.hash("Analyst@123", 10),
    bcrypt.hash("Viewer@123", 10)
  ]);

  const admin = await UserModel.findOneAndUpdate(
    { email: "admin@finance.local" },
    {
      name: "System Admin",
      email: "admin@finance.local",
      password: adminHash,
      role: "ADMIN",
      isActive: true
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  )
    .select("_id")
    .exec();

  await UserModel.findOneAndUpdate(
    { email: "analyst@finance.local" },
    {
      name: "Finance Analyst",
      email: "analyst@finance.local",
      password: analystHash,
      role: "ANALYST",
      isActive: true
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).exec();

  await UserModel.findOneAndUpdate(
    { email: "viewer@finance.local" },
    {
      name: "Dashboard Viewer",
      email: "viewer@finance.local",
      password: viewerHash,
      role: "VIEWER",
      isActive: true
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).exec();

  if (!admin) {
    throw new Error("Admin user could not be created");
  }

  const existingRecords = await FinancialRecordModel.countDocuments();
  if (existingRecords === 0) {
    await FinancialRecordModel.insertMany([
      {
        amount: 5200,
        type: "INCOME",
        category: "Salary",
        date: new Date("2026-01-05T00:00:00.000Z"),
        notes: "Monthly salary",
        createdById: admin._id
      },
      {
        amount: 1200,
        type: "EXPENSE",
        category: "Rent",
        date: new Date("2026-01-10T00:00:00.000Z"),
        notes: "Monthly house rent",
        createdById: admin._id
      },
      {
        amount: 400,
        type: "EXPENSE",
        category: "Groceries",
        date: new Date("2026-01-14T00:00:00.000Z"),
        notes: "Weekly groceries",
        createdById: admin._id
      },
      {
        amount: 850,
        type: "INCOME",
        category: "Freelance",
        date: new Date("2026-02-11T00:00:00.000Z"),
        notes: "Freelance project",
        createdById: admin._id
      }
    ]);
  }
}

main()
  .then(() => {
    console.log("Seed completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
