export interface HomeDetails {
  latitude: number;
  longitude: number;
  squareFootage: number;
  bedroom: number;
  bathroom: number;
  radiusInKm: number;
  garage: number;
  yearBuilt: number;
  hasPool: boolean;
  neighborhood: string;
  street: string;
  propertyType: string;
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
