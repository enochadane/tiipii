import ListingService from "@/services/listingService";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  try {
    const { searchParams } = new URL(request.url);
    const region = searchParams.get("region");

    if (!region) {
      return NextResponse.json(
        { error: "Region parameter is required." },
        { status: 400 }
      );
    }

    const data = await ListingService.getCityAggregates(region);

    return NextResponse.json({ cities: data }, { status: 200 });
  } catch (error) {
    console.error("Error fetching cities:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
