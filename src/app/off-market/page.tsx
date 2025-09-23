"use client";

/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useState } from "react";
import Select, { MultiValue } from "react-select";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PriceSummary from "@/components/offMarket/PriceSummary";
import HarvastUserSelector from "@/components/offMarket/HarvastUserSelector";
import debounce from "lodash.debounce";
import { OptionType } from "@/types/offMarket";
import { useOffMarketSearchContext } from "@/context/OffMarketSearchContext";
import SubscriptionForm from "@/components/form/stripe/SubscriptionForm";
import ContinueButton from "@/components/form/ContinueButton";
import { BeatLoader } from "react-spinners";

const OffMarketListings = () => {
  const {
    query,
    searchType,
    options,
    loading,
    subtotal,
    selectedUser,
    setQuery,
    setSearchType,
    setOptions,
    setLoading,
    setSelectedUser,
    setSubtotal,
  } = useOffMarketSearchContext();
  const [error, setError] = useState("");
  const [listingsCountPaidFor, setListingsCountPaidFor] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<
    MultiValue<OptionType>
  >([]);
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchOptions = useCallback(
    debounce(async (query: string, type: "region" | "city") => {
      if (!query) return;

      setLoading(true);
      try {
        const response = await fetch(
          `/api/location/search?type=${type}&query=${query}`
        );
        const data = await response.json();

        if (type === "region") {
          setOptions(
            Object.keys(data.cities).map((city) => ({
              value: city,
              label: `${city} (${data.cities[city].listingCount})`,
            }))
          );
        } else if (type === "city") {
          setOptions(
            Object.keys(data.neighborhoods).map((neighborhood) => ({
              value: neighborhood,
              label: `${neighborhood} (${data.neighborhoods[neighborhood].listingCount})`,
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching options:", error);
      } finally {
        setLoading(false);
      }
    }, 500),
    []
  );

  const resetForm = () => {
    setQuery("");
    setOptions([]);
    setSelectedOptions([]);
    setSubtotal(0);
    setListingsCountPaidFor(0);
    setSelectedUser(null);
  };

  const handleSearchTypeChange = (newSearchType: "region" | "city") => {
    setSearchType(newSearchType);
    resetForm();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setOptions([]);
      return;
    }

    fetchOptions(value, searchType);
  };

  const handleMultiSelectChange = (selected: MultiValue<OptionType>) => {
    setSelectedOptions(selected); // Update state
    const total = selected.reduce((sum, option) => {
      const listingCount = parseInt(
        option?.label.match(/\((\d+)\)/)?.[1] || "0",
        10
      );
      return sum + listingCount;
    }, 0);

    const listingCountTotal = total;

    const calculatedPrice = Math.ceil((listingCountTotal * 11) / 50) * 50 - 1;

    setListingsCountPaidFor(listingCountTotal);
    setSubtotal(calculatedPrice);
  };

  const handleUserSelect = (user: OptionType | null) => {
    setSelectedUser(user);
  };

  const handleSubmit = async () => {
    setSubmitLoading(true);
    try {
      const res = await fetch("/api/off-market", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          harvastUserId: selectedUser?.value,
          searchType,
          query,
          listingsCountPaidFor,
          price: subtotal * 100,
          options: selectedOptions,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Off Market data successfully saved!");
      } else {
        console.log("Error occured.");
        setError(data.error);
      }
    } catch (e) {
      setError("An error occurred. Please try again.");
      toast.error(error || "An unexpected error occurred.");
    } finally {
      setLoading(false);
      setSubmitLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 mt-20">
      <ToastContainer />
      <h1 className="text-2xl font-semibold mb-4">Off-Market Listings</h1>

      <div className="flex flex-col gap-4">
        <div className="w-1/2">
          <label htmlFor="searchType" className="block font-semibold mb-2">
            Search Type:
          </label>
          <Select
            id="searchType"
            value={{
              value: searchType,
              label: searchType.charAt(0).toUpperCase() + searchType.slice(1),
            }}
            onChange={(selected) =>
              selected &&
              handleSearchTypeChange(selected.value as "region" | "city")
            }
            options={[
              { value: "region", label: "Region" },
              { value: "city", label: "City" },
            ]}
            className="w-full"
            classNamePrefix="select"
            isSearchable={false}
            menuPlacement="auto"
            menuPosition="fixed"
            unstyled
            classNames={{
              control: (state) =>
                `p-1 border rounded-md w-full bg-white ${
                  state.isFocused
                    ? "ring-2 ring-blue-500 border-blue-500"
                    : "border-gray-300"
                }`,
              option: (state) =>
                `p-2 hover:bg-gray-100 ${
                  state.isSelected ? "bg-blue-100" : ""
                }`,
              menu: () =>
                "mt-1 border border-gray-200 rounded-md shadow-lg bg-white",
              singleValue: () => "text-gray-900",
              dropdownIndicator: () => "text-gray-500",
              indicatorSeparator: () => "bg-gray-300 mx-2",
              placeholder: () => "text-gray-400",
            }}
          />
        </div>

        <div className="w-1/2">
          <label htmlFor="query" className="block font-semibold mb-2">
            {searchType === "region" ? "Enter Region:" : "Enter City:"}
          </label>
          <input
            type="text"
            id="query"
            value={query}
            onChange={handleInputChange}
            placeholder={`Enter a ${searchType}`}
            className="p-2 border rounded-md w-full"
          />
        </div>

        <div className="w-1/2">
          <label htmlFor="options" className="block font-semibold mb-2">
            {searchType === "region" ? "Cities:" : "Neighborhoods:"}
          </label>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <Select
              isMulti
              options={options}
              value={selectedOptions}
              onChange={handleMultiSelectChange}
            />
          )}
        </div>
        <HarvastUserSelector onUserSelect={handleUserSelect} />
        <PriceSummary subtotal={subtotal} />

        <div className="flex justify-center w-1/2 mt-8">
          {submitLoading ? (
            <BeatLoader color="#000111" />
          ) : (
            <ContinueButton text="Save" onClick={handleSubmit} />
          )}
        </div>
      </div>

      <div className="text-center mt-10">
        <SubscriptionForm />
      </div>
    </div>
  );
};

export default OffMarketListings;
