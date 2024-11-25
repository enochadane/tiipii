export function mapPropertyData(property: any) {
  const address = {
    lat: property.lat,
    lng: property.lng,
    city: property.city,
  };
  const details = {
    sqft: property.sqft,
    propertyType: property.propertyType,
    style: property.style,
    numBedrooms: property.numBedrooms,
    numBathrooms: property.numBathrooms,
    numBedroomsPlus: property.numBedroomsPlus,
    numBathroomsPlus: property.numBathroomsPlus,
    swimmingPool: property.swimmingPool,
    ravineLot: property.ravineLot,
  };
  return { address, details };
}
