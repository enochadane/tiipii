/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useState, useCallback } from "react";
import Select, { MultiValue } from "react-select";
import PriceSummary from "@/components/offMarket/PriceSummary";
import HarvastUserSelector from "@/components/offMarket/HarvastUserSelector";
import debounce from "lodash.debounce";

interface OptionType {
  value: string;
  label: string;
}

const OffMarketListings = () => {
  const [subtotal, setSubtotal] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [city, setCity] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<string[]>([]);
  const [neighborhoodOptions, setNeighborhoodOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [loadingNeighborhoods, setLoadingNeighborhoods] = useState(false);
  const [selectedUser, setSelectedUser] = useState<OptionType | null>(null);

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
  const handleBack = () => setCurrentStep((prev) => Math.max(0, prev - 1));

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
            disabled={subtotal === 0}
          >
            Proceed to Checkout
          </button>
        </div>
      )}

      {currentStep === 1 && (
        <div className="text-center">
          <h2 className="text-xl font-medium mb-4">Checkout</h2>
          <p className="text-lg mb-4">
            You’re about to purchase off-market listings for{" "}
            <strong>${subtotal}</strong>.
          </p>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded shadow"
            onClick={() => alert("Redirect to payment gateway")}
          >
            Pay Now
          </button>
          <button
            className="mt-2 px-4 py-2 bg-gray-300 text-black rounded shadow"
            onClick={handleBack}
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default OffMarketListings;
