/* eslint-disable @typescript-eslint/no-explicit-any */
import { HomeDetails } from "@/types/homeValueEstimate";
import { calculateNeighborhoodAdjustment } from "@/utils/homeValueEstimator/getNeighborhoodAdjustment";
import { calculateStreetAdjustment } from "@/utils/homeValueEstimator/getStreetAdjustment";
import {
  calculateAverageLotSize,
  getLotSizeAdjustment,
} from "@/utils/homeValueEstimator/getLotSizeAdjustment";

export const calculateAdjustments = (
  homeDetails: HomeDetails,
  soldHousesInRadius: any,
  soldHousesInNeighborhood: any,
  soldHousesInStreet: any
) => {
  const { details, lot } = homeDetails;
  const { yearBuilt, swimmingPool: hasPool } = details;

  const validComparables = soldHousesInRadius.filter(
    (home: any) => home.details?.sqft && home.soldPrice
  );

  const totalPrice = validComparables.reduce(
    (sum: any, home: any) => sum + home.soldPrice,
    0
  );

  const totalSquareFootage = validComparables.reduce(
    (sum: number, home: any) => {
      const areaRange = home.details?.sqft.split("-").map(Number);
      if (areaRange.some(isNaN)) {
        console.warn(`Invalid sqft value: ${home.details?.sqft}`);
        return sum;
      }
      const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
      return sum + avgArea;
    },
    0
  );

  const avgPricePerSqFt =
    totalSquareFootage > 0 ? totalPrice / totalSquareFootage : 0;

  const ageAdjustment = Number(yearBuilt) >= 2000 ? 1.05 : 0.95;

  const poolAdjustment = hasPool ? 1.1 : 1;

  const neighborhoodAdjustment = calculateNeighborhoodAdjustment(
    soldHousesInRadius,
    soldHousesInNeighborhood
  );

  const streetAdjustment = calculateStreetAdjustment(
    soldHousesInRadius,
    soldHousesInStreet
  );

  const avgLotSize = calculateAverageLotSize(soldHousesInRadius);
  const lotSize = lot.depth * lot.width;
  const lotSizeAdjustment = getLotSizeAdjustment(lotSize, avgLotSize);

  return {
    avgPricePerSqFt,
    lotSizeAdjustment,
    ageAdjustment,
    neighborhoodAdjustment,
    streetAdjustment,
    poolAdjustment,
  };
};
