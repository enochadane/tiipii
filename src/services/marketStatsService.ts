import MarketStatsRepository from "@/repositories/MarketStats";

class MarketStatsService {
  static async getMarketStatsByMonth(month: string) {
    try {
      return MarketStatsRepository.getMarketStatsByMonth(month);
    } catch (error) {
      console.log("Error fetching market stats: ", error);
      throw error;
    }
  }
}

export default MarketStatsService;
