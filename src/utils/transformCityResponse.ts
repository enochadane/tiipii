export default function transformResponse(cityData: any) {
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
