/* eslint-disable @typescript-eslint/no-explicit-any */

export const calculateNeighborhoodAdjustment = (
  soldHousesInRadius: any,
  soldHousesInNeighborhood: any
) => {
  const overallAvgPricePerSqFt =
    soldHousesInRadius.reduce((sum: number, home: any) => {
      if (home.details?.sqft && home.soldPrice) {
        const areaRange = home.details?.sqft.split("-").map(Number);
        if (!areaRange.some(isNaN)) {
          const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
          const pricePerSqFt = home.soldPrice / avgArea;
          return sum + pricePerSqFt;
        }
      }
      return sum;
    }, 0) / soldHousesInRadius.length;

  const neighborhoodAvgPricePerSqFt =
    soldHousesInNeighborhood.length > 0
      ? soldHousesInNeighborhood.reduce((sum: number, home: any) => {
          if (home.details?.sqft && home.soldPrice) {
            const areaRange = home.details?.sqft.split("-").map(Number);
            if (!areaRange.some(isNaN)) {
              const avgArea =
                (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
              const pricePerSqFt = home.soldPrice / avgArea;
              return sum + pricePerSqFt;
            }
          }
          return sum;
        }, 0) / soldHousesInNeighborhood.length
      : 0;

  const neighborhoodAdjustment =
    neighborhoodAvgPricePerSqFt > 0 && overallAvgPricePerSqFt > 0
      ? neighborhoodAvgPricePerSqFt / overallAvgPricePerSqFt
      : 1;

  return neighborhoodAdjustment;
};
