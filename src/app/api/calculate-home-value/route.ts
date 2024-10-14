/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";
import { getSixMonthsAgo } from "@/utils/homeValueEstimator/getSixMonthsAgo";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const { address, details }: HomeDetails = await request.json();
  const sqftRange = getSqftRange(Number(details.sqft));

  const minSoldDate = getSixMonthsAgo();
  const radiusValues = [1, 2, 5, 10, 20, 50];

  try {
    const propertyTypesArray = details.propertyType
      .split(",")
      .map((type) => type.trim());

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
      minSoldDate,
    };

    if (Number(details.sqft) >= 1500) {
      paramsObj.minSqft = sqftRange.min.toString();
      paramsObj.maxSqft = sqftRange.max.toString();
    }

    for (const radius of radiusValues) {
      paramsObj.radius = radius.toString();
      const params = new URLSearchParams(paramsObj);

      if (details.swimmingPool) {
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
      let filteredListings = data.listings;

      if (Number(details.sqft) < 1500) {
        filteredListings = data.listings.filter((listing: any) => {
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
            ...data,
          },
          { status: 200 }
        );
      }
    }
    return NextResponse.json(
      { error: "Only few or no comparables found." },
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
