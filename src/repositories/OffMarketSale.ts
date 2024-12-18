import { eq } from "drizzle-orm";
import { db } from "@/db";
import { offMarketSales } from "@/db/schemas/offMarketSales";

class OffMarketSaleRepository {
  static async createOffMarketSale(offMarketSaleData: any) {
    await db.insert(offMarketSales).values(offMarketSaleData);
  }

  static async getOffMarketSalesByUser(harvastUserId: string) {
    return await db
      .select()
      .from(offMarketSales)
      .where(eq(offMarketSales.harvastUserId, harvastUserId));
  }
}

export default OffMarketSaleRepository;
