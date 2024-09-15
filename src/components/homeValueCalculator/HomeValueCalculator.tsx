"use client";

import React, { useState } from "react";

import { PropagateLoader } from "react-spinners";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { HomeDetails } from "@/types/homeValueEstimate";
import Places from "@components/homeValueCalculator/Places";
import { formatAddress } from "@/utils/formatAddress";

export default function HomeValueCalculator() {
  const [homeDetails, setHomeDetails] = useState<HomeDetails>({
    latitude: 43.8461256,
    longitude: -79.0241983,
    squareFootage: 1500,
    bedroom: 3,
    bathroom: 3,
    radiusInKm: 10,
    garage: 1,
    yearBuilt: 2005,
    neighborhood: "",
    hasPool: false,
    street: "",
    propertyType: "",
  });

  const [estimatedValue, setEstimatedValue] = useState<{
    minPrice: number | null;
    maxPrice: number | null;
    averagePrice: number | null;
  }>({
    minPrice: null,
    maxPrice: null,
    averagePrice: null,
  });

  const [listings, setListings] = useState<
    Array<{
      sp_dol: number;
      soldDate: Date;
      sqft: string;
      bedrooms: number;
      additionalBedrooms: number | null;
      bathrooms: number;
      neighborhood: string;
      address: string;
      county: string;
      municipality: string;
      propertyType: string;
    }>
  >([]);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setHomeDetails((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value === ""
          ? ""
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

  const handleAddressSelect = (
    address: string,
    latLng: { lat: number; lng: number }
  ) => {
    setHomeDetails((prev) => ({
      ...prev,
      street: address,
      latitude: latLng.lat,
      longitude: latLng.lng,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { street, neighborhood } = homeDetails;

    if (!street && !neighborhood) {
      toast.error("Please enter either an address or a neighborhood.", {
        position: "bottom-left",
      });
      return;
    }

    setEstimatedValue({ minPrice: null, maxPrice: null, averagePrice: null });
    setListings([]);
    setLoading(true);

    try {
      const response = await fetch(`/api/calculate-home-value`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ homeDetails }),
      });

      setLoading(false);

      if (response.status === 200) {
        const data = await response.json();
        if (data.message) {
          toast.info(data.message, { position: "bottom-left" });
        } else {
          setEstimatedValue({
            minPrice: data.minPrice,
            maxPrice: data.maxPrice,
            averagePrice: data.averagePrice,
          });

          setListings(data.soldListings || []);
        }
      } else if (response.status === 500) {
        toast.error("Server error occurred. Please try again later.", {
          position: "bottom-left",
        });
      } else {
        toast.error("An unexpected error occurred. Please try again.", {
          position: "bottom-left",
        });
      }
    } catch (error) {
      setLoading(false);
      toast.error("Something went wrong. Please try again.", {
        position: "bottom-left",
      });
    }
  };

  // const currentYear = new Date().getFullYear();
  // const years = Array.from(new Array(100), (val, index) => currentYear - index);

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
              value={homeDetails.squareFootage}
              onChange={handleChange}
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
              value={homeDetails.bedroom}
              onChange={handleChange}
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
              value={homeDetails.bathroom}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          {/* <div className="w-1/3">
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
              value={homeDetails.garage}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div> */}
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
              value={homeDetails.propertyType}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm bg-white outline-none"
            >
              <option value="">Select Property Type</option>
              <option value="Detached">Detached House</option>
              <option value="Condo Townhouse">Townhouse</option>
              <option value="Condo Apt">Condo</option>
              <option value="Semi-Detached">Semi-Detached</option>
            </select>
          </div>

          <div className="w-1/3">
            <label
              htmlFor="radiusInKm"
              className="block text-sm font-medium text-gray-700"
            >
              Radius in Km
            </label>
            <input
              type="number"
              id="radiusInKm"
              name="radiusInKm"
              value={homeDetails.radiusInKm}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          {/* <div className="w-1/2">
            <label
              htmlFor="yearBuilt"
              className="block text-sm font-medium text-gray-700"
            >
              Year Built
            </label>
            <select
              id="yearBuilt"
              name="yearBuilt"
              value={homeDetails.yearBuilt}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div> */}
          <div className="w-1/2">
            <label
              htmlFor="neighborhood"
              className="block text-sm font-medium text-gray-700"
            >
              Neighborhood
            </label>
            <input
              type="text"
              id="neighborhood"
              name="neighborhood"
              value={homeDetails.neighborhood}
              onChange={handleChange}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="hasPool" className="inline-flex items-center">
            <input
              type="checkbox"
              id="hasPool"
              name="hasPool"
              checked={homeDetails.hasPool}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Does the home have a pool?
            </span>
          </label>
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
        {estimatedValue.minPrice && (
          <div className="flex space-x-5">
            <h3 className="text-lg font-medium">Estimated Home Value</h3>

            <p className="text-xl text-green-600 font-bold">
              Min: $
              {estimatedValue.minPrice !== null &&
              estimatedValue.minPrice !== undefined
                ? estimatedValue.minPrice.toLocaleString()
                : "N/A"}
            </p>

            <p className="text-xl text-green-600 font-bold">
              Average: $
              {estimatedValue.averagePrice !== null &&
              estimatedValue.averagePrice !== undefined
                ? estimatedValue.averagePrice.toLocaleString()
                : "N/A"}
            </p>

            <p className="text-xl text-green-600 font-bold">
              Max: $
              {estimatedValue.maxPrice !== null &&
              estimatedValue.maxPrice !== undefined
                ? estimatedValue.maxPrice.toLocaleString()
                : "N/A"}
            </p>
          </div>
        )}
      </div>

      {listings.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-medium">Sold Listings</h3>
          <ul className="list-disc pl-5 mt-4 font-semibold">
            {listings.map((listing, index) => (
              <li key={index} className="mb-3">
                <div className="">
                  <p className="text-base truncate">
                    Address:{" "}
                    {formatAddress(
                      listing.address,
                      listing.municipality,
                      listing.county
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-base">
                    Price: ${listing.sp_dol.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="">
                    Bedrooms:{" "}
                    {`${listing.bedrooms} ${
                      listing.additionalBedrooms
                        ? `+ ${listing.additionalBedrooms} `
                        : ""
                    }`}
                    Bed
                  </span>
                </div>
                <div>
                  <span className="">Bathrooms: {listing.bathrooms} Bath</span>
                </div>
                <div>
                  <span className="">
                    Property Type: {listing.propertyType}
                  </span>
                </div>
                <div>
                  <span className="">
                    Square Footage:{" "}
                    {listing.sqft ? `${listing.sqft} sqft` : "None"}
                  </span>
                </div>
                <div>Neighborhood: {listing.neighborhood}</div>
                <div>
                  Sold Date:{" "}
                  {listing.soldDate
                    ? new Date(listing.soldDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "N/A"}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
