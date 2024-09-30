/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";
import { calculateAdjustments } from "@/utils/homeValueEstimator/calculateAdjustments";
import { getSixMonthsAgo } from "@/utils/homeValueEstimator/getSixMonthsAgo";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const homeDetails: HomeDetails = await request.json();
  const { address, details } = homeDetails;
  const sqftRange = getSqftRange(Number(details.sqft));

  const minSoldDate = getSixMonthsAgo();

  try {
    const propertyTypesArray = details.propertyType
      .split(",")
      .map((type) => type.trim());

    const params: { [key: string]: string } = {
      lastStatus: "Sld",
      aggregates: "lastStatus",
      status: "U",
      city: address.city,
      type: "sale",
      minBeds: details.numBedrooms.toString(),
      // maxBeds: details.numBedrooms.toString(),
      minBaths: details.numBathrooms.toString(),
      // maxBaths: details.numBathrooms.toString(),
      style: details.style.toString(),
      maxBedsPlus: "0",
      minSoldDate,
      //   minGarageSpaces: details.numGarageSpaces.toString(),
      //   propertyType: details.propertyType,
      //   style: details.style,
      //   swimmingPool: details.swimmingPool,
    };

    if (Number(details.sqft) >= 1500) {
      params.minSqft = sqftRange.min.toString();
      params.maxSqft = sqftRange.max.toString();
    }

    const radParams = new URLSearchParams({
      ...params,
      lat: address.lat.toString(),
      long: address.lng.toString(),
      radius: "2",
    });
    const neighborhoodParams = new URLSearchParams({
      ...params,
      neighborhood: address.neighborhood,
    });
    const streetParams = new URLSearchParams({
      ...params,
      streetName: address.streetName,
    });

    propertyTypesArray.forEach((type) => {
      radParams.append("propertyType", type);
    });
    propertyTypesArray.forEach((type) => {
      neighborhoodParams.append("propertyType", type);
    });
    propertyTypesArray.forEach((type) => {
      streetParams.append("propertyType", type);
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

    const filteredRadListings = radData.listings.filter((listing: any) => {
      const listingSqft = listing.details.sqft
        ? listing.details.sqft.split("-")
        : [];
      const upperSqft = listingSqft[1] ? Number(listingSqft[1]) : 0;

      console.log(upperSqft, details.sqft, "upper");

      return (
        !listing.details.sqft ||
        upperSqft <= 1500
      );
    });

    const filteredNeighborhoodListings = neighborhoodData.listings.filter(
      (listing: any) => {
        const listingSqft = listing.details.sqft
          ? listing.details.sqft.split("-")
          : [];
        const upperSqft = listingSqft[1] ? Number(listingSqft[1]) : 0;

        console.log(upperSqft, details.sqft, "upper");

        return (
          !listing.details.sqft ||
          upperSqft <= 1500
        );
      }
    );

    const filteredStreetListings = streetData.listings.filter(
      (listing: any) => {
        const listingSqft = listing.details.sqft
          ? listing.details.sqft.split("-")
          : [];
        const upperSqft = listingSqft[1] ? Number(listingSqft[1]) : 0;

        console.log(upperSqft, details.sqft, "upper");

        return (
          !listing.details.sqft ||
          upperSqft <= 1500
        );
      }
    );

    const {
      avgPricePerSqFt,
      ageAdjustment,
      poolAdjustment,
      lotSizeAdjustment,
      neighborhoodAdjustment,
      streetAdjustment,
    } = calculateAdjustments(
      homeDetails,
      filteredRadListings,
      filteredNeighborhoodListings,
      filteredStreetListings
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
        listingsByRadius: filteredRadListings,
        listingsByNeighborhood: filteredNeighborhoodListings,
        listingsByStreet: filteredStreetListings,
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
