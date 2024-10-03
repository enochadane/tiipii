import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";
import { getSixMonthsAgo } from "@/utils/homeValueEstimator/getSixMonthsAgo";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const { address, details }: HomeDetails = await request.json();

  try {
    // const propertyTypesArray = details.propertyType
    //   .split(",")
    //   .map((type) => type.trim());

    const paramsObj: { [key: string]: string } = {
      //   lastStatus: "Sld",
      //   aggregates: "lastStatus",
      //   status: "U",
      //   lat: address.lat.toString(),
      //   long: address.lng.toString(),
      //   city: address.city,
      //   type: "sale",
      //   minBeds: details.numBedrooms.toString(),
      // maxBeds: details.numBedrooms.toString(),
      //   minBaths: details.numBathrooms.toString(),
      // maxBaths: details.numBathrooms.toString(),
      //   style: details.style.toString(),
      //   maxBedsPlus: "0",
      //   minGarageSpaces: details.numGarageSpaces.toString(),
      //   propertyType: details.propertyType,
      //   style: details.style,
      //   swimmingPool: details.swimmingPool,
    };

    const params = new URLSearchParams(paramsObj);

    // propertyTypesArray.forEach((type) => {
    //   params.append("propertyType", type);
    // });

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
