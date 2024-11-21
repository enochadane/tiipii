import EstimationRepository from "@/repositories/Estimation";
import PropertyService from "@/services/propertyService";

class EstimationService {
  static async processAndSaveData(
    address: any,
    details: any,
    estimation: any,
    userEmail: string
  ) {
    const [savedProperty] = await PropertyService.saveProperty(
      address,
      details,
      userEmail
    );

    try {
      await EstimationRepository.saveEstimation({
        propertyId: savedProperty.id,
        minPrice: estimation.minPrice,
        maxPrice: estimation.maxPrice,
        averagePrice: estimation.averagePrice,
        listings: estimation.listings,
      });
    } catch (error) {
      console.log("Error Saving Estimation: ", error);
      throw error;
    }
  }

  static estimateValue(filteredListings: any, details: any) {
    const soldPrices = filteredListings.map(
      (listing: any) => listing.soldPrice
    );
    const totalSoldPrice = soldPrices.reduce(
      (acc: number, price: number) => acc + price,
      0
    );
    let averagePrice =
      soldPrices.length > 0 ? totalSoldPrice / soldPrices.length : null;
    let minPrice;
    let maxPrice;

    if (averagePrice) {
      minPrice = averagePrice * 0.94;
      maxPrice = averagePrice * 1.06;
    }

    if (details.swimmingPool) {
      minPrice = minPrice ? minPrice * 1.06 : null;
      averagePrice = averagePrice ? averagePrice * 1.075 : null;
      maxPrice = maxPrice ? maxPrice * 1.1 : null;
    }

    if (details.ravineLot) {
      minPrice = minPrice ? minPrice * 1.02 : null;
      averagePrice = averagePrice ? averagePrice * 1.04 : null;
      maxPrice = maxPrice ? maxPrice * 1.06 : null;
    }

    return {
      minPrice,
      maxPrice,
      averagePrice,
    };
  }

  static async getEstimations(
    propertyId: string,
    pageSize = 10,
    pageNumber = 1
  ) {
    try {
      const offset = (pageNumber - 1) * pageSize;

      return EstimationRepository.getEstimations(propertyId, pageSize, offset);
    } catch (error) {
      console.log("Error Fetching Estimations: ", error);
      throw error;
    }
  }
}

export default EstimationService;
