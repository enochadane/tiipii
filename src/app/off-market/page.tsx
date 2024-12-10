"use client";

/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback } from "react";
import Select, { MultiValue } from "react-select";
import PriceSummary from "@/components/offMarket/PriceSummary";
import HarvastUserSelector from "@/components/offMarket/HarvastUserSelector";
import debounce from "lodash.debounce";
import { OptionType } from "@/types/offMarket";
import { useOffMarketSearchContext } from "@/context/OffMarketSearchContext";
import SubscriptionForm from "@/components/form/stripe/SubscriptionForm";

const OffMarketListings = () => {
  const {
    query,
    searchType,
    options,
    loading,
    subtotal,
    setQuery,
    setSearchType,
    setOptions,
    setLoading,
    setSelectedUser,
    setSubtotal,
  } = useOffMarketSearchContext();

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setOptions([]);
      return;
    }

    fetchOptions(value, searchType);
  };

  const handleMultiSelectChange = (selectedOptions: MultiValue<OptionType>) => {
    const total = selectedOptions.reduce((sum, option) => {
      const listingCount = parseInt(
        option?.label.match(/\((\d+)\)/)?.[1] || "0",
        10
      );
      return sum + listingCount * 25;
    }, 0);

    setSubtotal(total);
  };

  const handleUserSelect = (user: OptionType | null) => {
    setSelectedUser(user);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 mt-20">
      <h1 className="text-2xl font-semibold mb-4">Off-Market Listings</h1>

      <div className="flex flex-col gap-4">
        <div className="w-1/2">
          <label htmlFor="searchType" className="block font-semibold mb-2">
            Search Type:
          </label>
          <select
            id="searchType"
            value={searchType}
            onChange={(e) => setSearchType(e.target.value as "region" | "city")}
            className="p-2 border rounded-md w-full"
          >
            <option value="region">Region</option>
            <option value="city">City</option>
          </select>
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
              onChange={handleMultiSelectChange}
            />
          )}
        </div>
        <HarvastUserSelector onUserSelect={handleUserSelect} />
        <PriceSummary subtotal={subtotal} />
      </div>

      <div className="text-center mt-10">
        <SubscriptionForm />
      </div>
    </div>
  );
};

export default OffMarketListings;
