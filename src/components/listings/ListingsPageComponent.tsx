/* eslint-disable @next/next/no-img-element */
import React from "react";

import ListingsList from "@components/listings/ListingsList";
import Pagination from "@components/common/Pagination";

import { useListingsContext } from "@/context/ListingsContext";
import { formatNumberWithCommas } from "@/utils/formatBudget";
import FilterForm from "../common/FilterForm";

const ListingsPageComponent = () => {
  const { paginationData, filters, setFilters } = useListingsContext();

  return (
    <div className="w-full">
      <div className="flex flex-row justify-between px-5 md:px-10 xl:px-16 mt-8 w-full">
        <div className="space-y-2">
          <h2 className="text-3xl lg:text-[40px] font-bold">Tiipii Listings</h2>
          <p className="text-gray-500 text-base lg:text-lg">
            {formatNumberWithCommas(paginationData.totalItems)} Homes found
          </p>
        </div>
      </div>
      <div>
        <FilterForm />
      </div>
      <div className="mt-8">
        <ListingsList />
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );
};

export default ListingsPageComponent;
