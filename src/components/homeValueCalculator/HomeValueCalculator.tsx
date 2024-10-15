/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";

import { PropagateLoader } from "react-spinners";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { HomeDetails } from "@/types/homeValueEstimate";
import Places from "@components/homeValueCalculator/Places";
import { propertyTypes, styles } from "@/utils/formOptions";

type Address = {
  area: string | null;
  city: string | null;
  country: string | null;
  district: string | null;
  majorIntersection: string | null;
  neighborhood: string | null;
  streetDirection: string | null;
  streetName: string | null;
  streetNumber: string | null;
  streetSuffix: string | null;
  unitNumber: string | null;
  zip: string | null;
  state: string | null;
  communityCode: string | null;
  streetDirectionPrefix: string | null;
};

function getShortAddress(address: Address) {
  const { streetNumber, streetName, streetSuffix, city, state, zip } = address;

  let shortAddress = "";

  if (streetNumber) shortAddress += `${streetNumber} `;
  if (streetName) shortAddress += `${streetName} `;
  if (streetSuffix) shortAddress += `${streetSuffix}, `;
  if (city) shortAddress += `${city}, `;
  if (state) shortAddress += `${state} `;
  if (zip) shortAddress += zip;

  return shortAddress.trim().replace(/,\s*$/, "");
}

export default function HomeValueCalculator() {
  const [homeDetails, setHomeDetails] = useState<HomeDetails>({
    address: {
      lat: 43.9401906,
      lng: -78.8384269,
      city: "",
      streetName: "",
      streetNumber: "",
      streetSuffix: "",
      unitNumber: "",
      zip: "",
      neighborhood: "",
    },
    details: {
      sqft: "2000",
      yearBuilt: "2000",
      propertyType: "",
      style: "",
      numBedrooms: 3,
      numBedroomsPlus: 0,
      numBathrooms: 3,
      numGarageSpaces: 1,
      swimmingPool: false,
      extras: ",",
    },
    lot: {
      depth: 100,
      width: 20,
    },
    taxes: {
      annualAmount: 0,
    },
  });

  const [loading, setLoading] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [soldListings, setSoldListings] = useState<any[]>([]);
  const [minSoldPrice, setMinSoldPrice] = useState<number | null>(null);
  const [maxSoldPrice, setMaxSoldPrice] = useState<number | null>(null);
  const [avgSoldPrice, setAvgSoldPrice] = useState<number | null>(null);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    section: keyof HomeDetails,
    field: string
  ) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setHomeDetails((prevState) => ({
      ...prevState,
      [section]: {
        ...prevState[section],
        [field]: value,
      },
    }));
  };

  const handleAddressSelect = (addressComponents: {
    lat: number;
    lng: number;
    city: string;
    streetNumber: string;
    streetName: string;
    streetSuffix: string;
    zip: string;
    neighborhood: string;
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

    setAvgSoldPrice(null);
    setMinSoldPrice(null);
    setMaxSoldPrice(null);
    setSoldListings([]);

    setLoading(true);

    try {
      const soldResponse = await fetch(`/api/calculate-home-value`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(homeDetails),
      });

      if (!soldResponse.ok) {
        const errorData = await soldResponse.json();
        toast.error(
          `Error: ${errorData.message || "Failed to fetch sold listings."}`,
          {
            position: "bottom-left",
          }
        );
        setLoading(false);
        return;
      }

      const soldData = await soldResponse.json();

      if (soldData.message === "Only few or no comparables found.") {
        toast.info("Only a few or no comparable listings found.", {
          position: "bottom-left",
        });
        setLoading(false);
        return;
      }

      setMinSoldPrice(soldData.minSoldPrice);
      setMaxSoldPrice(soldData.maxSoldPrice);
      setAvgSoldPrice(soldData.averageSoldPrice);
      setSoldListings(soldData.listings);

      setLoading(false);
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
              onChange={(e) => handleChange(e, "details", "sqft")}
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
              value={homeDetails.details.numGarageSpaces}
              onChange={(e) => handleChange(e, "details", "numGarageSpaces")}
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

          {/* <div className="w-1/3">
            <label
              htmlFor="depth"
              className="block text-sm font-medium text-gray-700"
            >
              Depth
            </label>
            <input
              type="number"
              id="depth"
              name="depth"
              value={homeDetails.lot.depth}
              onChange={(e) => handleChange(e, "lot", "depth")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>

          <div className="w-1/3">
            <label
              htmlFor="width"
              className="block text-sm font-medium text-gray-700"
            >
              Width
            </label>
            <input
              type="number"
              id="width"
              name="width"
              value={homeDetails.lot.width}
              onChange={(e) => handleChange(e, "lot", "width")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div> */}
        </div>

        <div className="flex space-x-4">
          <div className="w-1/3">
            <label
              htmlFor="swimmingPool"
              className="block text-sm font-medium text-gray-700"
            >
              Swimming Pool
            </label>
            <div className="mt-1">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  id="swimmingPool"
                  name="swimmingPool"
                  checked={homeDetails.details.swimmingPool}
                  onChange={(e) => handleChange(e, "details", "swimmingPool")}
                  className="form-checkbox h-5 w-5 text-blue-600"
                />
                <span className="ml-2">Has Swimming Pool</span>
              </label>
            </div>
          </div>

          <div className="w-1/3">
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
              htmlFor="bedroom"
              className="block text-sm font-medium text-gray-700"
            >
              Bedrooms Plus
            </label>
            <input
              type="number"
              id="bedroom"
              name="bedroom"
              value={homeDetails.details.numBedroomsPlus}
              onChange={(e) => handleChange(e, "details", "numBedroomsPlus")}
              className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm"
            />
          </div>

          {/* <div className="w-1/3">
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
          </div> */}
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white font-bold py-2 px-4 rounded-md"
        >
          Estimate Value
        </button>
      </form>

      <div className="flex justify-center">
        <div className="flex flex-col mt-4">
          {/* <div className="flex mt-4">
            {loading && <PropagateLoader color="#3c68d6" />}
            {estimate && estimateLow && estimateHigh && (
              <div className="space--5">
                <h3 className="text-lg font-medium">
                  Repliers Estimated Home Value
                </h3>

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

                <div>
                  {confidence && (
                    <p className="text-lg font-medium">
                      Confidence: {confidence.toFixed(2)}%
                    </p>
                  )}
                </div>
              </div>
            )}
          </div> */}

          <div className="flex mt-4">
            {loading && <PropagateLoader color="#3c68d6" />}
            {avgSoldPrice && minSoldPrice && maxSoldPrice && (
              <div className="space--5">
                <h3 className="text-lg font-medium">Wocketship Estimate #2</h3>

                <div className="flex space-x-5">
                  <p className="text-xl text-green-600 font-bold">
                    Min: ${minSoldPrice.toLocaleString()}
                  </p>

                  <p className="text-xl text-green-600 font-bold">
                    Average: ${avgSoldPrice.toLocaleString()}
                  </p>

                  <p className="text-xl text-green-600 font-bold">
                    Max: ${maxSoldPrice.toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* <div className="flex mt-4">
            {originalEstimator && (
              <div className="space--5">
                <h3 className="text-lg font-medium">
                  Wocketship Original Estimate
                </h3>

                <div className="flex space-x-5">
                  <p className="text-xl text-green-600 font-bold">
                    Estimate: ${originalEstimator.toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </div> */}
        </div>
      </div>

      {/* {listings.length > 0 && (
        <div className="mt-8 bg-blue-400 p-8">
          <h3 className="text-2xl font-bold">
            Repliers Estimate: Historical Values
          </h3>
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
      )} */}

      {soldListings?.length > 0 && (
        <div className="mt-8 bg-green-400 p-8">
          <h3 className="text-2xl py-5 font-bold">
            Estimate #2 Sold Listings Data
          </h3>
          <table className="table-auto border-collapse border-gray-200">
            <thead>
              <tr>
                <th className="border border-gray-200 px-4 py-2">Address</th>
                <th className="border border-gray-200 px-4 py-2">Sold Date</th>
                <th className="border border-gray-200 px-4 py-2">Price</th>
                <th className="border border-gray-200 px-4 py-2">Sqft</th>
                <th className="border border-gray-200 px-4 py-2">Beds</th>
                <th className="border border-gray-200 px-4 py-2">Baths</th>
                <th className="border border-gray-200 px-4 py-2">Beds +</th>
              </tr>
            </thead>
            <tbody>
              {soldListings.map((listing, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="border border-gray-200 px-4 py-2">
                    {getShortAddress(listing.address)}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {new Date(listing.soldDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    ${listing.soldPrice.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {listing.details.sqft}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {listing.details.numBedrooms}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {listing.details.numBathrooms}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {listing.details.numBedroomsPlus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* {originalEstimator && (
        <div className="mt-8 bg-red-300 p-8">
          {originalEstimator && (
            <div className="mt-5">
              <h3 className="text-2xl py-5 font-bold">
                Estimate #3 Wocketship Original Estimate
              </h3>
            </div>
          )}

          {listingsByRadius.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl py-5 font-bold">Listings By Radius</h3>
              <table className="table-auto border-collapse border-gray-200">
                <thead>
                  <tr>
                    <th className="border border-gray-200 px-4 py-2">
                      Address
                    </th>
                    <th className="border border-gray-200 px-4 py-2">
                      Sold Date
                    </th>
                    <th className="border border-gray-200 px-4 py-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {listingsByRadius.map((listing, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="border border-gray-200 px-4 py-2">
                        {getShortAddress(listing.address)}
                      </td>
                      <td className="border border-gray-200 px-4 py-2">
                        {new Date(listing.soldDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </td>
                      <td className="border border-gray-200 px-4 py-2">
                        ${listing.soldPrice.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(originalEstimator || listingsByNeighborhood.length > 0) && (
            <div className="mt-8">
              <h3 className="text-xl py-5 font-bold">
                Listings By Neighborhood
              </h3>
              <table className="table-auto border-collapse border-gray-200">
                <thead>
                  <tr>
                    <th className="border border-gray-200 px-4 py-2">
                      Address
                    </th>
                    <th className="border border-gray-200 px-4 py-2">
                      Sold Date
                    </th>
                    <th className="border border-gray-200 px-4 py-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {listingsByNeighborhood.map((listing, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="border border-gray-200 px-4 py-2">
                        {getShortAddress(listing.address)}
                      </td>
                      <td className="border border-gray-200 px-4 py-2">
                        {new Date(listing.soldDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </td>
                      <td className="border border-gray-200 px-4 py-2">
                        ${listing.soldPrice.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(originalEstimator || listingsByStreet.length > 0) && (
            <div className="mt-8">
              <h3 className="text-xl py-5 font-bold">Listings By Street</h3>
              <table className="table-auto border-collapse border-gray-200">
                <thead>
                  <tr>
                    <th className="border border-gray-200 px-4 py-2">
                      Address
                    </th>
                    <th className="border border-gray-200 px-4 py-2">
                      Sold Date
                    </th>
                    <th className="border border-gray-200 px-4 py-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {listingsByStreet.map((listing, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="border border-gray-200 px-4 py-2">
                        {getShortAddress(listing.address)}
                      </td>
                      <td className="border border-gray-200 px-4 py-2">
                        {new Date(listing.soldDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </td>
                      <td className="border border-gray-200 px-4 py-2">
                        ${listing.soldPrice.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )} */}
    </div>
  );
}
