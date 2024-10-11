"use client";

import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useMemo,
} from "react";

import {
  IListing,
  IListingsContextProps,
  IPaginationData,
} from "@/types/listings";

export const ListingsContext = createContext<IListingsContextProps>({
  listings: [] as IListing[],
  loading: true,
  searchQuery: {},
  filters: {
    page: 0,
  },
  setFilters: () => {},
  setSearchQuery: () => {},
  setLoading: () => {},
  setListings: () => {},
  paginationData: {
    currentPage: 0,
    itemsPerPage: 0,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const ListingsContextWrapper = (props: any) => {
  const [listings, setListings] = useState<IListing[]>([]);
  const [filters, setFilters] = useState({
    page: 0,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 1,
    itemsPerPage: 24,
    totalItems: 0,
  });
  const [city, setCity] = useState("");
  const [county, setCounty] = useState("");
  const [area, setArea] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [address, setAddress] = useState("");

  const setSearchQuery = (queryObj: any) => {
    if (queryObj.city) {
      setCity(queryObj.city);
      setCounty("");
      setArea("");
      setMunicipality("");
      setAddress("");
    } else if (queryObj.county) {
      setCity("");
      setCounty(queryObj.county);
      setArea("");
      setMunicipality("");
      setAddress("");
    } else if (queryObj.area) {
      setCity("");
      setCounty("");
      setArea(queryObj.area);
      setMunicipality("");
      setAddress("");
    } else if (queryObj.municipality) {
      setCity("");
      setCounty("");
      setArea("");
      setMunicipality(queryObj.municipality);
      setAddress("");
    } else if (queryObj.address) {
      setCity("");
      setCounty("");
      setArea("");
      setMunicipality("");
      setAddress(queryObj.address);
    }
  };

  const sharedState: IListingsContextProps = useMemo(
    () => ({
      listings,
      setListings,
      searchQuery: {
        city,
        county,
        area,
        municipality,
        address,
      },
      setSearchQuery,
      filters,
      setFilters,
      loading,
      setLoading,
      paginationData,
      setPaginationData,
    }),
    [
      address,
      city,
      county,
      area,
      filters,
      listings,
      loading,
      municipality,
      paginationData,
    ]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requestBody = {
          city: { eq: city },
          county: { eq: county },
          area: { eq: area },
          municipality: { eq: municipality },
          addr: { eq: address },
          limit: paginationData.itemsPerPage,
          ...filters,
        };

        const response = await fetch("/api/search", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        });

        const data = await response.json();
        console.log(data.listings[0].images, "data");

        setListings(data.listings);
        setPaginationData({
          currentPage: 1,
          itemsPerPage: 24,
          totalItems: data.numResults,
        });
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, [
    address,
    city,
    county,
    area,
    filters,
    municipality,
    paginationData.itemsPerPage,
  ]);

  return (
    <ListingsContext.Provider value={sharedState}>
      {props.children}
    </ListingsContext.Provider>
  );
};

export const useListingsContext = () => {
  return useContext(ListingsContext);
};
