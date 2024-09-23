import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";

const getSqftRange = (userInputSqft: number) => {
  const minSqft = 1000;
  const maxSqft = 3500;
  const step = 500;

  if (userInputSqft < minSqft) {
    return { min: minSqft, max: minSqft + step - 1 };
  }

  if (userInputSqft > maxSqft) {
    return { min: maxSqft, max: maxSqft + step - 1 };
  }

  const lowerBound = Math.floor(userInputSqft / step) * step;
  const upperBound = lowerBound + step - 1;

  return { min: lowerBound, max: upperBound };
};

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const { address, details }: HomeDetails = await request.json();
  const sqftRange = getSqftRange(Number(details.sqft));

  try {
    const params = new URLSearchParams({
      lastStatus: "Sld",
      aggregates: "lastStatus",
      status: "U",
      lat: address.lat.toString(),
      long: address.lng.toString(),
      city: address.city,
      radius: "15",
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

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error fetching sold listings:", error);
    return NextResponse.json(
      { error: "Error fetching sold listings." },
      { status: 500 }
    );
  }
};
