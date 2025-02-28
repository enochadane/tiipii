export const constructUrl = (data: any) => {
  const { address, city, county, suite, mlsNumber } = data;
  const addressSlug = address.replace(/\s+/g, '-');
  const encodedCity = encodeURIComponent(city);
  const encodedCounty = encodeURIComponent(county);
  return `/for-sale/${mlsNumber}/${
    suite ? `${suite}-` : ''
  }${encodedCity}-${encodedCounty}-${addressSlug}`;
};
