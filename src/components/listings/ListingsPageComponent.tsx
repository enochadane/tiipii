/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";

import ListingsList from "@components/listings/ListingsList";
import ListingsSort from "@components/listings/ListingsSort";
import Pagination from "@components/common/Pagination";
import MobileSortSheet from "@components/listings/ListingsSortSheet";

import { useListingsContext } from "@/context/ListingsContext";
import { constructSearchQuery } from "@/utils/constructSearchQuery";
import { formatNumberWithCommas } from "@/utils/formatBudget";

type Option = {
  text: string;
  value: string;
};

const ListingsPageComponent = () => {
  const { searchQuery, paginationData, filters, setFilters } =
    useListingsContext();
  const [selectedOption, setSelectedOption] = useState("Recommendation");
  const [openDropdown, setOpenDropdown] = useState(false);
  const [showSortSheet, setShowSortSheet] = useState(false);
  const [isFootbarHidden, setIsFootbarHidden] = useState(false);

  const sortOptions = [
    { text: "Recommendation", value: "recommendation" },
    { text: "Newest to Oldest", value: "newestToOldest" },
    { text: "Oldest to Newest", value: "oldestToNewest" },
    {
      text: "Lowest to Highest Prices",
      value: "lowestToHighestPrices",
    },
    {
      text: "Highest to Lowest Prices",
      value: "highestToLowestPrices",
    },
  ];

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option.text);

    if (option.value === "lowestToHighestPrices") {
      setFilters({ ...filters, sort: "lp_dol", sortDir: "asc" });
    } else if (option.value === "highestToLowestPrices") {
      setFilters({ ...filters, sort: "lp_dol", sortDir: "desc" });
    } else if (option.value === "newestToOldest") {
      setFilters({ ...filters, sort: "timestamp_sql", sortDir: "desc" });
    } else if (option.value === "oldestToNewest") {
      setFilters({ ...filters, sort: "timestamp_sql", sortDir: "asc" });
    } else {
      setFilters({ ...filters, sort: "", sortDir: "" });
    }

    setOpenDropdown(false);
    setShowSortSheet(false);
  };

  return (
    <div className="w-full">
      <div className="flex flex-row justify-between px-5 md:px-10 xl:px-16 mt-8 w-full">
        <div className="space-y-2">
          <h2 className="text-3xl lg:text-[40px] font-bold">
            <span className="capitalize">
              {constructSearchQuery(searchQuery)}
            </span>{" "}
            Homes for Sale
          </h2>
          <p className="text-gray-500 text-base lg:text-lg">
            We found {formatNumberWithCommas(10000)} Homes{" "}
            {constructSearchQuery(searchQuery) && (
              <span>
                in{" "}
                <span className="capitalize">
                  {constructSearchQuery(searchQuery)}
                </span>
              </span>
            )}{" "}
            for you
          </p>
        </div>
        <div className="hidden lg:flex space-x-2">
          <ListingsSort
            options={sortOptions}
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            selectedOption={selectedOption}
            handleOptionClick={handleOptionClick}
          />
          {/* <div className="flex items-center">
            <button className="flex justify-center items-center space-x-2 px-3 py-2 border rounded-md">
              <div>
                <Image
                  src="/images/icons/map.png"
                  alt="sort icon"
                  width={20}
                  height={20}
                />
              </div>
              <p className="text-base">Map View</p>
            </button>
          </div> */}
        </div>

        {showSortSheet && (
          <MobileSortSheet
            options={sortOptions}
            handleOptionClick={handleOptionClick}
            isFootbarHidden={isFootbarHidden}
          />
        )}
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
