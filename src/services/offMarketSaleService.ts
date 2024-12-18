import OffMarketSaleRepository from "@/repositories/OffMarketSale";

class OffMarketSaleService {
  static async createOffMarketSales(offMarketSaleData: any) {
    try {
      await OffMarketSaleRepository.createOffMarketSale(offMarketSaleData);
    } catch (error) {
      console.log("Error creating off market sales: ", error);
      throw error;
    }
  }

  static async getOffMarketSalesByUser(harvastUserId: string) {
    try {
      const [offMarketData] =
        await OffMarketSaleRepository.getOffMarketSalesByUser(harvastUserId);
      return offMarketData;
    } catch (error) {
      console.log("Error fetching off market sales: ", error);
      throw error;
    }
  }
}
export default OffMarketSaleService;
