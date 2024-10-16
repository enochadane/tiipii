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
  filters: {
    page: 1,
    resultsPerPage: 96,
    minBedrooms: 0,
    maxBedrooms: 100,
    minBathrooms: 0,
    maxBathrooms: 100,
    minBedroomsPlus: 0,
    maxBedroomsPlus: 100,
    city: "",
    status: [],
    lastStatus: [],
    type: [],
  },
  setFilters: () => {},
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
    page: 1,
    resultsPerPage: 96,
    minBedrooms: 0,
    maxBedrooms: 100,
    minBathrooms: 0,
    maxBathrooms: 100,
    minBedroomsPlus: 0,
    maxBedroomsPlus: 100,
    city: "",
    status: [],
    lastStatus: [],
    type: [],
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 0,
    itemsPerPage: 0,
    totalItems: 0,
  });

  const sharedState: IListingsContextProps = useMemo(
    () => ({
      listings,
      setListings,
      filters,
      setFilters,
      loading,
      setLoading,
      paginationData,
      setPaginationData,
    }),
    [filters, listings, loading, paginationData]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requestBody = {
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
        setListings(data.listings);

        setPaginationData({
          currentPage: data.page,
          itemsPerPage: data.pageSize,
          totalItems: data.count,
        });
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, [filters, paginationData.itemsPerPage]);

  return (
    <ListingsContext.Provider value={sharedState}>
      {props.children}
    </ListingsContext.Provider>
  );
};

export const useListingsContext = () => {
  return useContext(ListingsContext);
};
