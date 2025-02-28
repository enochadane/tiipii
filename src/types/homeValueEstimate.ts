export interface HomeDetails {
  address: {
    lat: number;
    lng: number;
    city: string;
    area?: string;
    streetName: string;
    streetNumber: string;
    streetSuffix: string;
    unitNumber?: string;
    zip: string;
    neighborhood: string;
  };
  details: {
    sqft: string;
    yearBuilt: string;
    propertyType: string;
    style: string;
    numBedrooms: number;
    numBedroomsPlus: number;
    numBathrooms: number;
    numBathroomsPlus: number;
    numGarageSpaces: number;
    swimmingPool: boolean;
    ravineLot: boolean;
    extras: string;
  };
  lot: {
    depth: number;
    width: number;
  };
  taxes: {
    annualAmount: number;
  };
}

export interface ComparableSale {
  salePrice: number;
  squareFootage: number;
  lotSize: number;
  yearBuilt: number;
  pool: boolean;
  neighborhood: string;
  street: string;
}

export interface MarketTrend {
  changePercentage: number;
}
