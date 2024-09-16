import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const { homeDetails }: { homeDetails: HomeDetails } = await request.json();

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_HOME_VALUE_CALCULATOR_API}/api/calculate-home-value`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ homeDetails }),
      }
    );

    const { minPrice, maxPrice, averagePrice, soldListings, message } =
      await response.json();

    if (message) {
      return NextResponse.json({ message }, { status: 200 });
    }

    return NextResponse.json(
      { minPrice, maxPrice, averagePrice, soldListings },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error calculating home estimate:", error);
    return NextResponse.json(
      { error: "Error calculating home estimate." },
      { status: 500 }
    );
  }
};
