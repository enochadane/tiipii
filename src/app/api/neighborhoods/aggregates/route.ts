import ListingService from "@/services/listingService";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    if (!city) {
      return NextResponse.json(
        { error: "City parameter is required." },
        { status: 400 }
      );
    }

    const data = await ListingService.getNeighborhoodAggregates(city);

    return NextResponse.json({ neighborhoods: data }, { status: 200 });
  } catch (error) {
    console.error("Error fetching neighborhoods:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
