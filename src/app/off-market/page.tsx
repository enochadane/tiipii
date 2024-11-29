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
    region,
    setRegion,
    cities,
    setCities,
    subtotal,
    setSubtotal,
    selectedUser,
    setSelectedUser,
  } = useOffMarketContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [cityOptions, setCityOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [loadingCities, setLoadingCities] = useState(false);

  const fetchCities = useCallback(
    debounce(async (region: string) => {
      if (!region) return;

      setLoadingCities(true);
      try {
        const response = await fetch(`/api/cities/aggregates?region=${region}`);
        const data = await response.json();
        console.log(data, "data");
        const citiesData = data.cities;

        const options = Object.keys(citiesData).map((city) => ({
          value: city,
          label: `${city} (${citiesData[city].listingCount})`,
          mlsNumbers: citiesData[city].mlsNumbers,
        }));
        setCityOptions(options);
      } catch (error) {
        console.error("Error fetching cities:", error);
      } finally {
        setLoadingCities(false);
      }
    }, 500),
    []
  );

  const handleRegionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRegion = e.target.value;
    setRegion(newRegion);
    if (!newRegion) {
      setCities([]);
      setCityOptions([]);
      setSubtotal(0);
    }

    fetchCities(newRegion);
  };

  const handleMultiSelectChange = (selectedOptions: MultiValue<OptionType>) => {
    const selectedValues = selectedOptions.map((option) => option.value);
    setCities(selectedValues);

    const total = selectedOptions.reduce((sum, option) => {
      const city = cityOptions.find((n) => n.value === option.value);
      const cityCount = parseInt(
        city?.label.match(/\((\d+)\)/)?.[1] || "0",
        10
      );
      return sum + cityCount * 25;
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
                Region:
                <input
                  type="text"
                  value={region}
                  onChange={handleRegionChange}
                  placeholder="Enter region"
                  className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
                />
              </label>
            </div>

            <div className="w-1/2 pt-3">
              <label>
                Cities:
                {loadingCities ? (
                  <p>Loading cities...</p>
                ) : (
                  <Select
                    isMulti
                    options={cityOptions}
                    value={cityOptions.filter((option) =>
                      cities.includes(option.value)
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
