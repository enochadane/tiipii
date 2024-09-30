/* eslint-disable @typescript-eslint/no-explicit-any */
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
      numBathrooms: 3,
      numGarageSpaces: 1,
      swimmingPool: "",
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

  const [listings, setListings] = useState<{ month: string; value: number }[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<string | null>(null);
  const [estimateLow, setEstimateLow] = useState<string | null>(null);
  const [estimateHigh, setEstimateHigh] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [soldListings, setSoldListings] = useState<any[]>([]);
  const [minSoldPrice, setMinSoldPrice] = useState<number | null>(null);
  const [maxSoldPrice, setMaxSoldPrice] = useState<number | null>(null);
  const [avgSoldPrice, setAvgSoldPrice] = useState<number | null>(null);

  const [listingsByRadius, setListingsByRadius] = useState<any[]>([]);
  const [listingsByNeighborhood, setListingsByNeighborhood] = useState<any[]>(
    []
  );
  const [listingsByStreet, setListingsByStreet] = useState<any[]>([]);
  const [originalEstimator, setOriginalEstimator] = useState<number | null>(
    null
  );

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

    setEstimate(null);
    setEstimateLow(null);
    setEstimateHigh(null);
    setConfidence(null);
    setListings([]);

    setAvgSoldPrice(null);
    setMinSoldPrice(null);
    setMaxSoldPrice(null);
    setSoldListings([]);

    setOriginalEstimator(null);
    setListingsByRadius([]);
    setListingsByNeighborhood([]);
    setListingsByStreet([]);
    setLoading(true);

    try {
      const response = await fetch(`/api/calculate-home-value`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(homeDetails),
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(
          `Error: ${errorData.message || "Failed to calculate home value."}`,
          {
            position: "bottom-left",
          }
        );
        setLoading(false);
        return;
      }

      const soldResponse = await fetch(
        `/api/calculate-home-value/from-sold-listings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(homeDetails),
        }
      );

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

      const wocketshipEstimateResponse = await fetch(
        `/api/calculate-home-value/original-estimator`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(homeDetails),
        }
      );

      // if (!wocketshipEstimateResponse.ok) {
      //   const errorData = await wocketshipEstimateResponse.json();
      //   toast.error(
      //     `Error: ${errorData.message || "Failed to get original estimator."}`,
      //     {
      //       position: "bottom-left",
      //     }
      //   );
      //   setLoading(false);
      //   return;
      // }

      const wocketshipEstimateData = await wocketshipEstimateResponse.json();
      setOriginalEstimator(wocketshipEstimateData.estimate);
      setListingsByRadius(wocketshipEstimateData.listingsByRadius || []);
      setListingsByNeighborhood(
        wocketshipEstimateData.listingsByNeighborhood || []
      );
      setListingsByStreet(wocketshipEstimateData.listingsByStreet || []);

      const soldData = await soldResponse.json();
      const minSoldPrice = soldData.statistics.listPrice.min;
      const maxSoldPrice = soldData.statistics.listPrice.max;
      const soldPrices = soldData.listings.map(
        (listing: any) => listing.soldPrice
      );
      const totalSoldPrice = soldPrices.reduce(
        (acc: number, price: number) => acc + price,
        0
      );
      const averageSoldPrice =
        soldPrices.length > 0 ? totalSoldPrice / soldPrices.length : null;

      setMinSoldPrice(minSoldPrice);
      setMaxSoldPrice(maxSoldPrice);
      setAvgSoldPrice(Number(averageSoldPrice));
      setSoldListings(soldData.listings);

      if (averageSoldPrice) {
        const minSwingPrice = averageSoldPrice * 0.94;
        const maxSwingPrice = averageSoldPrice * 1.06;

        setMinSoldPrice(minSwingPrice);
        setMaxSoldPrice(maxSwingPrice);
      }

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

          <div className="w-1/3">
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

      <div className="flex justify-center">
        <div className="flex flex-col mt-4">
          <div className="flex mt-4">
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
          </div>

          <div className="flex mt-4">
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

          <div className="flex mt-4">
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
          </div>
        </div>
      </div>

      {listings.length > 0 && (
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
      )}

      {soldListings.length > 0 && (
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {originalEstimator && (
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
      )}
    </div>
  );
}
