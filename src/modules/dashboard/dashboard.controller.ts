import { Request, Response, NextFunction } from "express";
import { FinancialRecordModel } from "../../models/financialRecord.model";

function monthKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function buildMonthlyTrends(rows: Array<{ amount: number; type: "INCOME" | "EXPENSE"; date: Date }>) {
  const trendMap = new Map<string, { month: string; income: number; expense: number }>();

  for (const row of rows) {
    const key = monthKey(row.date);
    const existing = trendMap.get(key) ?? { month: key, income: 0, expense: 0 };

    if (row.type === "INCOME") {
      existing.income += row.amount;
    } else {
      existing.expense += row.amount;
    }

    trendMap.set(key, existing);
  }

  return Array.from(trendMap.values());
}

export async function getDashboardSummary(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const [incomeAgg, expenseAgg, categoryTotals, recent] = await Promise.all([
      FinancialRecordModel.aggregate([
        { $match: { isDeleted: false, type: "INCOME" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ]),
      FinancialRecordModel.aggregate([
        { $match: { isDeleted: false, type: "EXPENSE" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ]),
      FinancialRecordModel.aggregate([
        { $match: { isDeleted: false } },
        { $group: { _id: "$category", total: { $sum: "$amount" } } },
        { $sort: { total: -1 } }
      ]),
      FinancialRecordModel.find({ isDeleted: false })
        .sort({ date: -1 })
        .limit(10)
        .populate("createdBy", "name email role")
        .exec()
    ]);

    const totalIncome = incomeAgg[0]?.total ?? 0;
    const totalExpenses = expenseAgg[0]?.total ?? 0;
    const netBalance = totalIncome - totalExpenses;

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setUTCMonth(sixMonthsAgo.getUTCMonth() - 5);
    sixMonthsAgo.setUTCDate(1);
    sixMonthsAgo.setUTCHours(0, 0, 0, 0);

    const trendRows = await FinancialRecordModel.find({
      isDeleted: false,
      date: {
        $gte: sixMonthsAgo
      }
    })
      .select("amount type date")
      .sort({ date: 1 })
      .lean()
      .exec();

    const monthlyTrends = buildMonthlyTrends(trendRows);

    res.json({
      success: true,
      data: {
        totals: {
          income: totalIncome,
          expenses: totalExpenses,
          netBalance
        },
        categoryTotals: categoryTotals.map((item) => ({
          category: item._id,
          total: item.total ?? 0
        })),
        monthlyTrends,
        recentActivity: recent.map((item) => item.toJSON())
      }
    });
  } catch (error) {
    next(error);
  }
}
