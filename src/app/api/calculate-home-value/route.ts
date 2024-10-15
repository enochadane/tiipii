/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";
import { getSixMonthsAgo } from "@/utils/homeValueEstimator/getSixMonthsAgo";

const validateHomeDetails = (address: any, details: any) => {
  const requiredFields = [
    { name: "address.lat", value: address.lat },
    { name: "address.lng", value: address.lng },
    { name: "address.city", value: address.city },
    { name: "details.sqft", value: details.sqft },
    { name: "details.propertyType", value: details.propertyType },
    { name: "details.style", value: details.style },
    { name: "details.numBedrooms", value: details.numBedrooms },
    { name: "details.numBedroomsPlus", value: details.numBedroomsPlus },
    { name: "details.numBathrooms", value: details.numBathrooms },
    { name: "details.swimmingPool", value: details.swimmingPool },
  ];

  const missingFields = requiredFields
    .filter(
      (field) =>
        field.value === undefined || field.value === null || field.value === ""
    )
    .map((field) => field.name);

  if (missingFields.length > 0) {
    return { isValid: false, missingFields };
  }

  return { isValid: true };
};

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const { address, details }: HomeDetails = await request.json();

  const { isValid, missingFields } = validateHomeDetails(address, details);
  if (!isValid) {
    return NextResponse.json(
      {
        error: `Validation failed. Missing required fields: ${(
          missingFields as string[]
        ).join(", ")}`,
      },
      { status: 400 }
    );
  }

  const sqftRange = getSqftRange(Number(details.sqft));

  const minSoldDate = getSixMonthsAgo();
  const radiusValues = [1, 2, 5, 10, 20, 50];

  try {
    const propertyTypesArray = details.propertyType
      .split(",")
      .map((type) => type.trim());

    let combinedListings: any[] = [];

    for (const radius of radiusValues) {
      // First request: Fetch listings with minBeds and maxBedsPlus: 0
      const paramsObj: { [key: string]: string } = {
        lastStatus: "Sld",
        aggregates: "lastStatus",
        status: "U",
        type: "sale",
        lat: address.lat.toString(),
        long: address.lng.toString(),
        city: address.city,
        minBeds: details.numBedrooms.toString(),
        minBaths: details.numBathrooms.toString(),
        style: details.style.toString(),
        maxBedsPlus: "0",
        // minBedsPlus: details.numBedroomsPlus.toString(),
        swimmingPool: "none",
        minSoldDate,
      };

      if (Number(details.sqft) >= 1500) {
        paramsObj.minSqft = sqftRange.min.toString();
        paramsObj.maxSqft = sqftRange.max.toString();
      }

      paramsObj.radius = radius.toString();
      const params = new URLSearchParams(paramsObj);

      if (details.swimmingPool) {
        params.delete("swimmingPool", "none");
        const swimmingPoolValues = ["inground", "abv grnd", "indoor"];
        swimmingPoolValues.forEach((value) => {
          params.append("swimmingPool", value);
        });
      }

      propertyTypesArray.forEach((type) => {
        params.append("propertyType", type);
      });

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_REPLIERS_API}/listings?${params.toString()}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
          },
        }
      );

      const data = await response.json();
      combinedListings = [...combinedListings, ...data.listings];

      const paramsObjPlus = {
        ...paramsObj,
        minBedsPlus: details.numBedroomsPlus.toString(),
      };

      const paramsPlus = new URLSearchParams(paramsObjPlus);
      paramsPlus.delete("maxBedsPlus", "0");

      if (details.swimmingPool) {
        params.delete("swimmingPool", "none");
        const swimmingPoolValues = ["inground", "abv grnd", "indoor"];
        swimmingPoolValues.forEach((value) => {
          params.append("swimmingPool", value);
        });
      }

      propertyTypesArray.forEach((type) => {
        paramsPlus.append("propertyType", type);
      });

      const responsePlus = await fetch(
        `${
          process.env.NEXT_PUBLIC_REPLIERS_API
        }/listings?${paramsPlus.toString()}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
          },
        }
      );

      const dataPlus = await responsePlus.json();
      combinedListings = [...combinedListings, ...dataPlus.listings];

      let filteredListings = combinedListings.filter((listing: any) => {
        return (
          Number(listing.details.numBedrooms) >= Number(details.numBedrooms) &&
          Number(listing.details.numBedroomsPlus || 0) >=
            Number(details.numBedroomsPlus || 0)
        );
      });

      if (Number(details.sqft) < 1500) {
        filteredListings = filteredListings.filter((listing: any) => {
          const listingSqft = listing.details.sqft
            ? listing.details.sqft.split("-")
            : [];
          const upperSqft = listingSqft[1] ? Number(listingSqft[1]) : 0;

          return !listing.details.sqft || upperSqft <= 1500;
        });
      }

      if (filteredListings.length >= 3) {
        const soldPrices = filteredListings.map(
          (listing: any) => listing.soldPrice
        );
        const totalSoldPrice = soldPrices.reduce(
          (acc: number, price: number) => acc + price,
          0
        );
        const averageSoldPrice =
          soldPrices.length > 0 ? totalSoldPrice / soldPrices.length : null;
        let minSoldPrice;
        let maxSoldPrice;

        if (averageSoldPrice) {
          minSoldPrice = averageSoldPrice * 0.94;
          maxSoldPrice = averageSoldPrice * 1.06;
        }

        return NextResponse.json(
          {
            minSoldPrice,
            maxSoldPrice,
            averageSoldPrice,
            listings: filteredListings,
          },
          { status: 200 }
        );
      }
    }
    return NextResponse.json(
      { message: "Only few or no comparables found." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching sold listings:", error);
    return NextResponse.json(
      { error: "Error fetching sold listings." },
      { status: 500 }
    );
  }
};
