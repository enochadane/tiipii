import ListingRepository from "@/repositories/Listing";
import transformResponse from "@/utils/transformCityResponse";

class ListingService {
  static async getCityAggregates(region: string) {
    if (!region) {
      throw new Error("Region name is required.");
    }

    const citydData = await ListingRepository.getCityAggregates(region);

    return transformResponse(citydData);
  }
}

export default ListingService;
