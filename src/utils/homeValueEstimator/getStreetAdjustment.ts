/* eslint-disable @typescript-eslint/no-explicit-any */

export const calculateStreetAdjustment = (
  soldHousesInRadius: any,
  soldHousesInStreet: any
) => {
  if (soldHousesInStreet.length === 0) {
    return 1;
  }

  const avgStreetPricePerSqFt =
    soldHousesInStreet.reduce((sum: number, home: any) => {
      const areaRange = home.details?.sqft.split("-").map(Number);
      if (!areaRange.some(isNaN)) {
        const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
        const pricePerSqFt = home.soldPrice / avgArea;
        return sum + pricePerSqFt;
      }
      return sum;
    }, 0) / soldHousesInStreet.length;

  const overallAvgPricePerSqFt =
    soldHousesInRadius.reduce((sum: number, home: any) => {
      const areaRange = home.details?.sqft.split("-").map(Number);
      if (!areaRange.some(isNaN)) {
        const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
        const pricePerSqFt = home.soldPrice / avgArea;
        return sum + pricePerSqFt;
      }
      return sum;
    }, 0) / soldHousesInRadius.length;

  const streetAdjustment = avgStreetPricePerSqFt / overallAvgPricePerSqFt;

  return streetAdjustment;
};
