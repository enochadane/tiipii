import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const homeDetails: HomeDetails = await request.json();

  const firstPropertyType = homeDetails.details.propertyType
    .split(",")[0]
    .trim();
  homeDetails.details.propertyType = firstPropertyType;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_REPLIERS_API}/estimates`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
        },
        body: JSON.stringify(homeDetails),
      }
    );

    const data = await response.json();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error calculating home estimate:", error);
    return NextResponse.json(
      { error: "Error calculating home estimate." },
      { status: 500 }
    );
  }
};
