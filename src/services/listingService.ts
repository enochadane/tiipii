import ListingRepository from "@/repositories/Listing";
import { ListingQueryParams } from "@/types/listings";
import {
  transformCityResponse,
  transformNeighborhoodResponse,
} from "@/utils/transformLocationResponse";

class ListingService {
  static async getListings(params: ListingQueryParams) {
    try {
      const {
        mlsNumbers,
        lastStatus,
        status,
        type,
        minUpdatedOn,
        maxUpdatedOn,
        sortField,
        sortOrder,
        pageSize,
        pageNumber,
      } = params;

      const { data, count } = await ListingRepository.getListings({
        mlsNumbers,
        lastStatus,
        status,
        type,
        minUpdatedOn,
        maxUpdatedOn,
        sortField,
        sortOrder,
        pageSize,
        pageNumber,
      });

      return { totalCount: count, listings: data };
    } catch (error) {
      console.log("Error fetching listings.", error);
      throw error;
    }
  }

  static async getCityAggregates(region: string) {
    try {
      if (!region) {
        throw new Error("Region name is required.");
      }

      const citydData = await ListingRepository.getCityAggregates(region);

      return transformCityResponse(citydData);
    } catch (error) {
      console.log("Error fetching region aggregates.", error);
      throw error;
    }
  }

  static async getNeighborhoodAggregates(city: string) {
    try {
      if (!city) {
        throw new Error("City name is required.");
      }

      const neighborhoodData =
        await ListingRepository.getNeighborhoodAggregates(city);

      return transformNeighborhoodResponse(neighborhoodData);
    } catch (error) {
      console.log("Error fetching neighborhood aggregates.", error);
      throw error;
    }
  }
}

export default ListingService;
