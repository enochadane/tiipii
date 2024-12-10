export function transformCityResponse(cityData: any) {
  const transformedCities = cityData.reduce(
    (acc: any, { city, listingCount, mlsNumbers }: any) => {
      acc[city || ""] = {
        listingCount: parseInt(listingCount, 10),
        mlsNumbers: mlsNumbers || [],
      };
      return acc;
    },
    {}
  );

  return transformedCities;
}

export function transformNeighborhoodResponse(neighborhoodData: any) {
  const transformedNeighborhoods = neighborhoodData.reduce(
    (acc: any, { neighborhood, listingCount, mlsNumbers }: any) => {
      acc[neighborhood || ""] = {
        listingCount: parseInt(listingCount, 10),
        mlsNumbers: mlsNumbers || [],
      };
      return acc;
    },
    {}
  );

  return transformedNeighborhoods;
}
