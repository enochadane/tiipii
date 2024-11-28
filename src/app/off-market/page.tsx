/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useState, useCallback } from "react";
import Select, { MultiValue } from "react-select";
import PriceSummary from "@/components/offMarket/PriceSummary";
import HarvastUserSelector from "@/components/offMarket/HarvastUserSelector";
import debounce from "lodash.debounce";
import { OptionType } from "@/types/offMarket";
import { useOffMarketContext } from "@/context/OffMarketContext";
import PaymentForm from "@/components/form/stripe/PaymentForm";

const OffMarketListings = () => {
  const {
    city,
    setCity,
    neighborhoods,
    setNeighborhoods,
    subtotal,
    setSubtotal,
    selectedUser,
    setSelectedUser,
  } = useOffMarketContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [neighborhoodOptions, setNeighborhoodOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [loadingNeighborhoods, setLoadingNeighborhoods] = useState(false);

  const fetchNeighborhoods = useCallback(
    debounce(async (city: string) => {
      if (!city) return;

      setLoadingNeighborhoods(true);
      try {
        const response = await fetch(
          `/api/neighborhoods/aggregates?city=${city}`
        );
        const data = await response.json();
        const neighborhoodsData = data.neighborhoods;

        const options = Object.keys(neighborhoodsData).map((neighborhood) => ({
          value: neighborhood,
          label: `${neighborhood} (${neighborhoodsData[neighborhood]})`,
        }));
        setNeighborhoodOptions(options);

        const allSelectedNeighborhoods = options.map((option) => option.value);
        setNeighborhoods(allSelectedNeighborhoods);

        const total = options.reduce((sum, option) => {
          const count = parseInt(
            option.label.match(/\((\d+)\)/)?.[1] || "0",
            10
          );
          return sum + count * 25;
        }, 0);
        setSubtotal(total);
      } catch (error) {
        console.error("Error fetching neighborhoods:", error);
      } finally {
        setLoadingNeighborhoods(false);
      }
    }, 500),
    []
  );

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newCity = e.target.value;
    setCity(newCity);
    if (!newCity) {
      setNeighborhoods([]);
      setNeighborhoodOptions([]);
      setSubtotal(0);
    }

    fetchNeighborhoods(newCity);
  };

  const handleMultiSelectChange = (selectedOptions: MultiValue<OptionType>) => {
    const selectedValues = selectedOptions.map((option) => option.value);
    setNeighborhoods(selectedValues);

    const total = selectedOptions.reduce((sum, option) => {
      const neighborhood = neighborhoodOptions.find(
        (n) => n.value === option.value
      );
      const neighborhoodCount = parseInt(
        neighborhood?.label.match(/\((\d+)\)/)?.[1] || "0",
        10
      );
      return sum + neighborhoodCount * 25;
    }, 0);

    setSubtotal(total);
  };

  const handleUserSelect = (user: OptionType | null) => {
    setSelectedUser(user);
  };

  const handleNext = () => setCurrentStep((prev) => prev + 1);

  return (
    <div className="max-w-4xl mx-auto p-4 mt-20">
      <h1 className="text-2xl font-semibold mb-4">Off-Market Listings</h1>

      {currentStep === 0 && (
        <div>
          <div className="w-full">
            <div className="w-1/2">
              <label>
                City:
                <input
                  type="text"
                  value={city}
                  onChange={handleCityChange}
                  placeholder="Enter city"
                  className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
                />
              </label>
            </div>

            <div className="w-1/2 pt-3">
              <label>
                Neighborhoods:
                {loadingNeighborhoods ? (
                  <p>Loading neighborhoods...</p>
                ) : (
                  <Select
                    isMulti
                    options={neighborhoodOptions}
                    value={neighborhoodOptions.filter((option) =>
                      neighborhoods.includes(option.value)
                    )}
                    onChange={handleMultiSelectChange}
                  />
                )}
              </label>
            </div>
          </div>
          <HarvastUserSelector onUserSelect={handleUserSelect} />
          <PriceSummary subtotal={subtotal} />
          <button
            className="mt-4 px-4 py-2 bg-primary text-white rounded shadow"
            onClick={handleNext}
            disabled={subtotal === 0 || selectedUser?.value == ""}
          >
            Proceed to Checkout
          </button>
        </div>
      )}

      {currentStep === 1 && (
        <div className="text-center">
          <PaymentForm />
        </div>
      )}
    </div>
  );
};

export default OffMarketListings;
