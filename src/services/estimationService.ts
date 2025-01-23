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

  static async calculateEstimate(
    address: any,
    details: any,
    maxSoldDate?: any
  ) {
    const sqftRange = getSqftRange(Number(details.sqft));
    const minSoldDate = getSixMonthsAgo(maxSoldDate);
    const radiusValues = [1, 2, 5, 10, 20, 50];

    const propertyTypesArray = details.propertyType
      .split(",")
      .map((type: string) => type.trim());

    const paramsObj: { [key: string]: string } = {
      lastStatus: "Sld",
      aggregates: "lastStatus",
      status: "U",
      type: "sale",
      lat: address.lat.toString(),
      long: address.lng.toString(),
      city: address.city,
      minBedrooms: details.numBedrooms.toString(),
      minBaths: details.numBathrooms.toString(),
      style: details.style.toString(),
      minBedroomsPlus: details.numBedroomsPlus.toString(),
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
      params.append("propertyType", type);
    });

    for (const radius of radiusValues) {
      params.set("radius", radius.toString());

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_REPLIERS_API}/listings?${params.toString()}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
          },
        }
      );

      const data = await response.json();
      let filteredListings = data.listings;

      if (Number(details.sqft) < 1500) {
        filteredListings = filteredListings.filter((listing: any) => {
          const listingSqft = listing.details.sqft
            ? listing.details.sqft.split("-")
            : [];
          const upperSqft = listingSqft[1] ? Number(listingSqft[1]) : 0;

          return !listing.details.sqft || upperSqft <= 1500;
        });
      }

      if (filteredListings.length >= 3) {
        const { averagePrice, minPrice, maxPrice } = this.estimateValue(
          filteredListings,
          details
        );

        const mlsNumbers = filteredListings.map(
          (listing: any) => listing.mlsNumber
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
