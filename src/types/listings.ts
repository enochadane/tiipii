import { Dispatch, SetStateAction } from "react";

export interface IListing {
  totalParkingSpaces: string;
  hasLink: string;
  realtor: string;
  type: string;
  listPrice: number;
  listDate: string;
  soldPrice: number;
  soldDate: string;
  heatingSystem: string;
  laundryLevel: string;
  legalDescription: string;
  status: string;
  lastStatus: string;
  levels: {
    level1: string;
    level2: string;
    level3: string;
    level4: string;
    level5: string;
    level6: string;
    level7: string;
    level8: string;
    level9: string;
    level10: string;
    level11: string;
    level12: string;
  };
  lotSizeCode: string;
  price: number;
  mlsNumber: string;
  additionalText: string;
  address: IAddress;
  map: {
    latitude: number;
    longitude: number;
    point: string;
  };
  permissions: {
    displayAddressOnInternet: string;
    displayPublic: string;
    displayInternetEntireListing: string;
  };
  images: string[];
  photoCount: number;
  details: {
    airConditioning: string;
    basement1: string;
    basement2: string | null;
    centralVac: string | null;
    den: string;
    description: string;
    elevator: string;
    exteriorConstruction1: string;
    exteriorConstruction2: string | null;
    furnished: string;
    garage: string;
    heating: string;
    numBathrooms: number;
    numBathroomsPlus: number | null;
    numBedrooms: number;
    numBedroomsPlus: number | null;
    numFireplaces: string;
    numGarageSpaces: number;
    numParkingSpaces: number;
    numRooms: number;
    numRoomsPlus: number | null;
    patio: string;
    propertyType: string;
    sqft: string;
    style: string;
    swimmingPool: string | null;
    virtualTourUrl: string | null;
    yearBuilt: string;
  };
  saleOrRent: string;
  squareFeet: string;
  street: string;
  bedrooms: number;
  additionalBedrooms: number;
  bathrooms: number;
  municipalityDistrict: string;
  municipality: string;
  picturesUpdated: string;
  insuranceBuilding: string | null;
  municipalityCode: string;
  sharePercentage: string | null;
  area: string;
  suite: string;
  county: string;
  style: string;
  yearBuilt: string;
  garage: number;
  additionalRooms: number;
  daysOnMarket: number;
  occupancy: string;
  updatedOn: string;
  condo: {
    buildingInsurance: string;
    condoCorp: string;
    condoCorpNum: string;
    exposure: string;
    lockerNumber: string | null;
    locker: string;
    parkingType: string;
    pets: string;
    propertyMgr: string;
    stories: string;
    fees: {
      cableInlc: string | null;
      heatIncl: string;
      hydroIncl: string | null;
      maintenance: string | null;
      parkingIncl: string | null;
      taxesIncl: string | null;
      waterIncl: string | null;
    };
    lockerUnitNumber: string | null;
    ensuiteLaundry: string;
    sharesPercentage: string | null;
    lockerLevel: string | null;
    unitNumber: string;
    amenities: string[];
  };
  taxes: {
    annualAmount: number | null;
    assessmentYear: number | null;
  };
  timestamps: {
    idxUpdated: string | null;
    listingUpdated: string;
    photosUpdated: string;
    conditionalExpiryDate: string | null;
    terminatedDate: string | null;
    suspendedDate: string | null;
    listingEntryDate: string;
    closedDate: string;
    unavailableDate: string;
    expiryDate: string;
    extensionEntryDate: string | null;
    possessionDate: string;
    repliersUpdatedOn: string;
  };
  rooms: {
    level: string | null;
    count: string;
    pieces: string;
  }[];
  agents: string[];
  boardId: number;
}

export interface IAddress {
  area: string;
  city: string;
  country: string | null;
  district: string;
  majorIntersection: string;
  neighborhood: string;
  streetDirection: string | null;
  streetName: string;
  streetNumber: string;
  streetSuffix: string;
  unitNumber: string;
  zip: string;
  state: string;
  communityCode: string;
  streetDirectionPrefix: string | null;
}

export interface IListingsListProps {
  listings: IListing[];
}

export interface IListingItemProps {
  listing: IListing;
  liked?: boolean;
}

export interface IPaginationData {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export interface IFilter {
  page: number;
  resultsPerPage: number;
  city: string;
  minListPrice: number;
  maxListPrice: number;
  minBedrooms: number;
  status: string[];
  lastStatus: string[];
  type: string[];
  filterLast45Days: boolean;
  sortBy: string;
  propertyType: string[];
  neighborhood: string[];
}

export type dropdownItemType = {
  text: string;
  value?: string | number;
};

export interface IListingsContextProps {
  listings: IListing[];
  setListings: Dispatch<SetStateAction<any>>;
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<any>>;
  paginationData: IPaginationData;
  setPaginationData: Dispatch<SetStateAction<IPaginationData>>;
}

export interface ListingQueryParams {
  mlsNumbers?: string[];
  lastStatus?: string | null;
  status?: string | null;
  type?: string | null;
  minUpdatedOn?: string | null;
  maxUpdatedOn?: string | null;
  sortField: string;
  sortOrder: "asc" | "desc";
  pageNumber: number;
  pageSize: number;
}
