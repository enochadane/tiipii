/* eslint-disable react/no-is-mounted */
import EstimationRepository from "@/repositories/Estimation";
import PropertyService from "@/services/propertyService";
import { getSixMonthsAgo } from "@/utils/homeValueEstimator/getSixMonthsAgo";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";

class EstimationService {
  static async processAndSaveData(
    address: any,
    details: any,
    estimation: any,
    userEmail: string
  ) {
    try {
      const [savedProperty] = await PropertyService.saveProperty(
        address,
        details,
        userEmail
      );

      await this.saveEstimation(savedProperty.id, estimation);
    } catch (error) {
      console.log(
        "Error Processing and Saving Property and Estimation Data: ",
        error
      );
      throw error;
    }
  }

  static async saveEstimation(propertyId: string, estimation: any) {
    try {
      await EstimationRepository.saveEstimation({
        propertyId,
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

  static async getAllEstimationsByAPropertyId(propertyId: string) {
    try {
      return EstimationRepository.getAllEstimationsByAPropertyId(propertyId);
    } catch (error) {
      console.log("Error Fetching Estimations: ", error);
      throw error;
    }
  }

  static async updateEstimation(estimationId: string, estimation: any) {
    try {
      return EstimationRepository.updateEstimation(estimationId, estimation);
    } catch (error) {
      console.log("Error updating Estimation: ", error);
      throw error;
    }
  }

  static estimateValue(filteredListings: any, details: any) {
    const soldPrices = filteredListings.map(
      (listing: any) => listing.ClosePrice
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

  static async calculateEstimate(
    address: any,
    details: any,
    maxSoldDate?: any
  ) {
    const sqftRange = getSqftRange(Number(details.sqft));
    const minSoldDate = getSixMonthsAgo(maxSoldDate);
    const radiusValues = [2];

    const propertyTypesArray = details.propertyType
      .split(",")
      .map((type: string) => type.trim());

    const soldMlsStatuses = [
      "Sold",
      "Sold Conditional",
      "Sold Conditional Escape",
    ];

    const paramsObj: { [key: string]: string } = {
      standardStatus: "Closed",
      transactionType: "sale",
      latitude: address.lat.toString(),
      longitude: address.lng.toString(),
      city: address.city,
      minBedrooms: details.numBedrooms.toString(),
      minBaths: details.numBathrooms.toString(),
      style: details.style.toString(),
      minSoldDate,
    };

    if (maxSoldDate) {
      maxSoldDate = new Date(maxSoldDate).toISOString().split("T")[0];
      paramsObj.maxSoldDate = maxSoldDate;
    }

    if (Number(details.sqft) >= 1500) {
      paramsObj.minSqft = sqftRange.min.toString();
      paramsObj.maxSqft = sqftRange.max.toString();
    }

    const params = new URLSearchParams(paramsObj);

    propertyTypesArray.forEach((type: string) => {
      params.append("propertySubType", type);
    });

    soldMlsStatuses.forEach((mlsStatus) => {
      params.append("mlsStatus", mlsStatus);
    });

    for (const radius of radiusValues) {
      params.set("radius", radius.toString());
      console.log("params: ", params.toString());

      const startTime = performance.now();
      const response = await fetch(
        `https://fj67m75nvc.execute-api.us-west-2.amazonaws.com/dev/listings?${params.toString()}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      const endTime = performance.now();
      const fetchTime = endTime - startTime;
      console.log(`Fetch call took ${fetchTime.toFixed(2)} milliseconds`);

      const data = await response.json();
      let filteredListings = data.listings;
      console.log("ListingsLength: ", filteredListings.length);

      if (Number(details.sqft) < 1500) {
        filteredListings = filteredListings.filter((listing: any) => {
          const listingSqft = listing.BuildingAreaTotal;

          return !listingSqft || listingSqft <= 1500;
        });
      }
      console.log("FilteredListingsLength < 1500: ", filteredListings.length);

      if (filteredListings.length >= 1) {
        const { averagePrice, minPrice, maxPrice } = this.estimateValue(
          filteredListings,
          details
        );

        const mlsNumbers = filteredListings.map(
          (listing: any) => listing.ListingKey
        );

        return {
          minPrice: Math.floor(minPrice || 0),
          maxPrice: Math.floor(maxPrice || 0),
          averagePrice: Math.floor(averagePrice || 0),
          listings: filteredListings,
          mlsNumbers,
        };
      }
    }

    return { message: "Only few or no comparables found." };
  }
}

export default EstimationService;
