"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const mongoose_1 = require("../lib/mongoose");
const user_model_1 = require("../models/user.model");
const financialRecord_model_1 = require("../models/financialRecord.model");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
async function main() {
    await (0, mongoose_1.connectDatabase)();
    const [adminHash, analystHash, viewerHash] = await Promise.all([
        bcryptjs_1.default.hash("Admin@123", 10),
        bcryptjs_1.default.hash("Analyst@123", 10),
        bcryptjs_1.default.hash("Viewer@123", 10)
    ]);
    const admin = await user_model_1.UserModel.findOneAndUpdate({ email: "admin@finance.local" }, {
        name: "System Admin",
        email: "admin@finance.local",
        password: adminHash,
        role: "ADMIN",
        isActive: true
    }, { new: true, upsert: true, setDefaultsOnInsert: true })
        .select("_id")
        .exec();
    await user_model_1.UserModel.findOneAndUpdate({ email: "analyst@finance.local" }, {
        name: "Finance Analyst",
        email: "analyst@finance.local",
        password: analystHash,
        role: "ANALYST",
        isActive: true
    }, { new: true, upsert: true, setDefaultsOnInsert: true }).exec();
    await user_model_1.UserModel.findOneAndUpdate({ email: "viewer@finance.local" }, {
        name: "Dashboard Viewer",
        email: "viewer@finance.local",
        password: viewerHash,
        role: "VIEWER",
        isActive: true
    }, { new: true, upsert: true, setDefaultsOnInsert: true }).exec();
    if (!admin) {
        throw new Error("Admin user could not be created");
    }
    const existingRecords = await financialRecord_model_1.FinancialRecordModel.countDocuments();
    if (existingRecords === 0) {
        await financialRecord_model_1.FinancialRecordModel.insertMany([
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
