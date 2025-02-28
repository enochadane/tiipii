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
  const timestamps = {
    createdAt: property.createdAt,
    updatedAt: property.updatedAt,
  };
  return { address, details, timestamps };
}

export function reverseMapPropertyData(address: any, details: any) {
  return {
    lat: address.lat,
    lng: address.lng,
    city: address.city,
    area: address.area,
    zip: address.zip,
    fullAddress: address.fullAddress,
    sqft: details.sqft,
    lotWidth: details.lotWidth,
    lotDepth: details.lotDepth,
    propertyType: details.propertyType,
    style: details.style,
    numBedrooms: details.numBedrooms,
    numBathrooms: details.numBathrooms,
    numBedroomsPlus: details.numBedroomsPlus,
    numBathroomsPlus: details.numBathroomsPlus,
    basementFinished: details.basementFinished,
    yearBuilt: details.yearBuilt,
    swimmingPool: details.swimmingPool,
    ravineLot: details.ravineLot,
  };
}
