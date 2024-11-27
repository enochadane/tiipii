export default function transformResponse(neighborhoodData: any) {
  const transformedNeighborhoods = neighborhoodData.reduce(
    (acc: any, { neighborhood, listingCount }: any) => {
      acc[neighborhood || ""] = parseInt(listingCount, 10);
      return acc;
    },
    {}
  );

  return transformedNeighborhoods;
}
