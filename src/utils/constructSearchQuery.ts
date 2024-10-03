export const constructSearchQuery = (searchQuery: any) => {
  if (searchQuery.city) {
    return searchQuery.city;
  } else if (searchQuery.county) {
    return searchQuery.county;
  } else if (searchQuery.area) {
    return searchQuery.area;
  } else if (searchQuery.municipality) {
    return searchQuery.municipality;
  } else if (searchQuery.address) {
    return searchQuery.address;
  } else {
    return '';
  }
};
