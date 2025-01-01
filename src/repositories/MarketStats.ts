import { db } from "@/db";
import { marketStats } from "@/db/schemas/marketStats";
import { eq } from "drizzle-orm";

class MarketStatsRepository {
  static async getMarketStatsByMonth(month: string) {
    const result = await db
      .select()
      .from(marketStats)
      .where(eq(marketStats.month, month));

    return result[0];
  }
}

export default MarketStatsRepository;
