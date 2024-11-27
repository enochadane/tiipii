import ListingRepository from "@/repositories/Listing";
import transformResponse from "@/utils/transformNeighborhoodResponse";

class ListingService {
  static async getNeighborhoodAggregates(city: string) {
    if (!city) {
      throw new Error("City name is required.");
    }

    const neighborhoodData = await ListingRepository.getNeighborhoodAggregates(
      city
    );

    return transformResponse(neighborhoodData);
  }
}

export default ListingService;
