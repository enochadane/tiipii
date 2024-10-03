import { Dispatch, SetStateAction } from "react";

export interface IListing {
  uuid: string;
  totalParkingSpaces: string;
  hasLink: string;
  realtor: string;
  heatingSystem: string;
  laundryLevel: string;
  legalDescription: string;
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
  address: string;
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
  rooms: number;
  style: string;
  yearBuilt: string;
  garage: number;
  additionalRooms: number;
  photos: string[];
  createdAt: string;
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
}

export type dropdownItemType = {
  text: string;
  value?: string | number;
};

export interface IListingsContextProps {
  listings: IListing[];
  setListings: Dispatch<SetStateAction<any>>;
  searchQuery: {
    city?: string;
    county?: string;
    area?: string;
    municipality?: string;
    address?: string;
  };
  setSearchQuery: Dispatch<SetStateAction<any>>;
  filters: IFilter;
  setFilters: Dispatch<SetStateAction<any>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<any>>;
  paginationData: IPaginationData;
  setPaginationData: Dispatch<SetStateAction<IPaginationData>>;
}
