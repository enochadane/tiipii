import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";
import { calculateAdjustments } from "@/utils/homeValueEstimator/calculateAdjustments";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const homeDetails: HomeDetails = await request.json();
  const { address, details } = homeDetails;
  const sqftRange = getSqftRange(Number(details.sqft));

  try {
    const params = {
      lastStatus: "Sld",
      aggregates: "lastStatus",
      status: "U",
      city: address.city,
      type: "sale",
      min_sqft: sqftRange.min.toString(),
      max_sqft: sqftRange.max.toString(),
      minBeds: details.numBedrooms.toString(),
      maxBeds: details.numBedrooms.toString(),
      minBaths: details.numBathrooms.toString(),
      maxBaths: details.numBathrooms.toString(),
      //   minGarageSpaces: details.numGarageSpaces.toString(),
      //   propertyType: details.propertyType,
      //   style: details.style,
      //   swimmingPool: details.swimmingPool,
    };
    const radParams = new URLSearchParams({
      ...params,
      lat: address.lat.toString(),
      long: address.lng.toString(),
      radius: "15",
    });
    const neighborhoodParams = new URLSearchParams({
      ...params,
      neighborhood: address.neighborhood,
    });
    const streetParams = new URLSearchParams({
      ...params,
      streetName: address.streetName,
    });

    const radResponse = await fetch(
      `${
        process.env.NEXT_PUBLIC_REPLIERS_API
      }/listings?${radParams.toString()}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
        },
      }
    );

    const neighborhoodResponse = await fetch(
      `${
        process.env.NEXT_PUBLIC_REPLIERS_API
      }/listings?${neighborhoodParams.toString()}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
        },
      }
    );

    const streetResponse = await fetch(
      `${
        process.env.NEXT_PUBLIC_REPLIERS_API
      }/listings?${streetParams.toString()}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
        },
      }
    );

    const radData = await radResponse.json();
    const neighborhoodData = await neighborhoodResponse.json();
    const streetData = await streetResponse.json();

    const {
      avgPricePerSqFt,
      ageAdjustment,
      poolAdjustment,
      lotSizeAdjustment,
      neighborhoodAdjustment,
      streetAdjustment,
    } = calculateAdjustments(
      homeDetails,
      radData.listings,
      neighborhoodData.listings,
      streetData.listings
    );

    const estimate =
      avgPricePerSqFt *
      parseFloat(details.sqft) *
      lotSizeAdjustment *
      ageAdjustment *
      neighborhoodAdjustment *
      streetAdjustment *
      poolAdjustment;

    if (estimate <= 0)
      throw new Error("Couldn't find valid listings to do the estimate");

    return NextResponse.json(
      {
        estimate,
        listingsByRadius: radData.listings,
        listingsByNeighborhood: neighborhoodData.listings,
        listingsByStreet: streetData.listings,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Couldn't find valid listings to do the estimate", error);
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
};
