"use client";

import React, { useState } from "react";

import { PropagateLoader } from "react-spinners";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { HomeDetails } from "@/types/homeValueEstimate";
import Places from "@components/homeValueCalculator/Places";
import {
  propertyTypes,
  styles,
  swimmingPoolOptions,
} from "@/utils/formOptions";

export default function HomeValueCalculator() {
  const [homeDetails, setHomeDetails] = useState<HomeDetails>({
    address: {
      city: "",
      streetName: "",
      streetNumber: "",
      streetSuffix: "",
      unitNumber: "",
      zip: "",
    },
    details: {
      sqft: "1500",
      yearBuilt: "2000",
      propertyType: "",
      style: "",
      numBedrooms: 3,
      numBathrooms: 3,
      numGarageSpaces: 1,
      swimmingPool: "",
      extras: ",",
    },
    taxes: {
      annualAmount: 0,
    },
  });

  const [listings, setListings] = useState<{ month: string; value: number }[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<string | null>(null);
  const [estimateLow, setEstimateLow] = useState<string | null>(null);
  const [estimateHigh, setEstimateHigh] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    section: keyof HomeDetails,
    field: string
  ) => {
    const { value } = event.target;

    setHomeDetails((prevState) => ({
      ...prevState,
      [section]: {
        ...prevState[section],
        [field]: value,
      },
    }));
  };

  const handleAddressSelect = (addressComponents: {
    city: string;
    streetNumber: string;
    streetName: string;
    streetSuffix: string;
    zip: string;
  }) => {
    setHomeDetails((prev) => ({
      ...prev,
      address: addressComponents,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { streetNumber, streetName, streetSuffix, zip } = homeDetails.address;

    if (!streetNumber || !streetName || !streetSuffix || !zip) {
      toast.error("Please enter a valid address.", {
        position: "bottom-left",
      });
      return;
    }

    setEstimate(null);
    setEstimateLow(null);
    setEstimateHigh(null);
    setConfidence(null);
    setListings([]);
    setLoading(true);

    try {
      const response = await fetch(
        `https://${process.env.NEXT_PUBLIC_REPLIERS_API}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
          },
          body: JSON.stringify(homeDetails),
        }
      );

      setLoading(false);

      const data = await response.json();

      const { estimate, estimateLow, estimateHigh, confidence, history } = data;

      setEstimate(estimate);
      setEstimateLow(estimateLow);
      setEstimateHigh(estimateHigh);
      setConfidence(confidence);

      const formattedHistory = Object.entries(history.mth).map(
        ([month, value]) => ({
          month,
          value: (value as { value: number }).value,
        })
      );

      setListings(formattedHistory);
    } catch (error) {
      setLoading(false);
      toast.error("Something went wrong. Please try again.", {
        position: "bottom-left",
      });
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from(new Array(100), (val, index) => currentYear - index);

  return (
    <div className="max-w-5xl mx-auto p-4 pb-8 bg-white rounded shadow-md">
      <ToastContainer />
      <h2 className="text-xl font-bold mb-4">Home Value Estimator</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <Places onAddressSelect={handleAddressSelect} />
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="squareFootage"
              className="block text-sm font-medium text-gray-700"
            >
              Square Footage
            </label>
            <input
              type="number"
              id="squareFootage"
              name="squareFootage"
              value={homeDetails.details.sqft}
              onChange={(e) => handleChange(e, "address", "city")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/3">
            <label
              htmlFor="bedroom"
              className="block text-sm font-medium text-gray-700"
            >
              Bedrooms
            </label>
            <input
              type="number"
              id="bedroom"
              name="bedroom"
              value={homeDetails.details.numBedrooms}
              onChange={(e) => handleChange(e, "details", "numBedrooms")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/3">
            <label
              htmlFor="bathroom"
              className="block text-sm font-medium text-gray-700"
            >
              Bathrooms
            </label>
            <input
              type="number"
              id="bathroom"
              name="bathroom"
              value={homeDetails.details.numBathrooms}
              onChange={(e) => handleChange(e, "details", "numBathrooms")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div className="w-1/3">
            <label
              htmlFor="garage"
              className="block text-sm font-medium text-gray-700"
            >
              Garage
            </label>
            <input
              type="number"
              id="garage"
              name="garage"
              value={homeDetails.details.numGarageSpaces}
              onChange={(e) => handleChange(e, "details", "numGarageSpaces")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label
              htmlFor="propertyType"
              className="block text-sm font-medium text-gray-700"
            >
              Property Type
            </label>
            <select
              id="propertyType"
              name="propertyType"
              value={homeDetails.details.propertyType}
              onChange={(e) => handleChange(e, "details", "propertyType")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm bg-white outline-none"
            >
              {propertyTypes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="w-1/2">
            <label
              htmlFor="style"
              className="block text-sm font-medium text-gray-700"
            >
              Style
            </label>
            <select
              id="style"
              name="style"
              value={homeDetails.details.style}
              onChange={(e) => handleChange(e, "details", "style")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm bg-white outline-none"
            >
              {styles.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex space-x-4">
          <div className="w-1/3">
            <label
              htmlFor="swimmingPool"
              className="block text-sm font-medium text-gray-700"
            >
              Swimming Pool
            </label>
            <select
              id="swimmingPool"
              name="swimmingPool"
              value={homeDetails.details.swimmingPool}
              onChange={(e) => handleChange(e, "details", "swimmingPool")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm bg-white outline-none"
            >
              {swimmingPoolOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-1/2">
            <label
              htmlFor="yearBuilt"
              className="block text-sm font-medium text-gray-700"
            >
              Year Built
            </label>
            <select
              id="yearBuilt"
              name="yearBuilt"
              value={homeDetails.details.yearBuilt}
              onChange={(e) => handleChange(e, "details", "yearBuilt")}
              className="mt-1 p-2 block w-full border border-gray-300 bg-white rounded-md shadow-sm"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="w-1/3">
            <label
              htmlFor="annualAmount"
              className="block text-sm font-medium text-gray-700"
            >
              Annual Tax Amount
            </label>
            <input
              type="number"
              id="annualAmount"
              name="annualAmount"
              value={homeDetails.taxes.annualAmount}
              onChange={(e) => handleChange(e, "taxes", "annualAmount")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white font-bold py-2 px-4 rounded-md"
        >
          Estimate Value
        </button>
      </form>

      <div className="flex justify-center mt-4">
        {loading && <PropagateLoader color="#3c68d6" />}
        {estimate && estimateLow && estimateHigh && (
          <div className="space--5">
            <h3 className="text-lg font-medium">Estimated Home Value</h3>

            <div className="flex space-x-5">
              <p className="text-xl text-green-600 font-bold">
                Min: ${estimateLow.toLocaleString()}
              </p>

              <p className="text-xl text-green-600 font-bold">
                Average: ${estimate.toLocaleString()}
              </p>

              <p className="text-xl text-green-600 font-bold">
                Max: ${estimateHigh.toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </div>

      <div>
        {confidence && (
          <p className="text-lg font-medium">
            Confidence: {confidence.toFixed(2)}%
          </p>
        )}
      </div>

      {listings.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-medium">Historical Values</h3>
          <table className="table-auto border-collapse border-gray-200">
            <thead>
              <tr>
                <th className="border border-gray-200 px-4 py-2">Month</th>
                <th className="border border-gray-200 px-4 py-2">Value</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="border border-gray-200 px-4 py-2">
                    {listing.month}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    ${listing.value.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
