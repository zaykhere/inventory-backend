import {Request, Response} from "express";
import {prisma} from "../lib/prisma";

export const getDashboardMetrics = async (req: Request, res: Response) => {
  try {
    const [
      popularProducts,
      salesSummary,
      purchaseSummary,
      expenseSummary,
      expenseByCategorySummaryRaw,
    ] = await Promise.all([
      prisma.products.findMany({
        take: 15,
        orderBy: { stockQuantity: "desc" },
      }),

      prisma.salesSummary.findMany({
        take: 5,
        orderBy: { date: "desc" },
      }),

      prisma.purchaseSummary.findMany({
        take: 5,
        orderBy: { date: "desc" },
      }),

      prisma.expenseSummary.findMany({
        take: 5,
        orderBy: { date: "desc" },
      }),

      prisma.expenseByCategory.findMany({
        take: 5,
        orderBy: { date: "desc" },
      }),
    ]);

    const expenseByCategorySummary = expenseByCategorySummaryRaw.map(
      (item) => ({
        ...item,
        amount: item.amount.toString(),
      })
    );

    res.json({
      popularProducts,
      salesSummary,
      purchaseSummary,
      expenseSummary,
      expenseByCategorySummary,
    });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving dashboard metrics" });
  }
};
