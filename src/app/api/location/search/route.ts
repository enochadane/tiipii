import ListingService from "@/services/listingService";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const query = searchParams.get("query");

    if (!type || !query) {
      return NextResponse.json(
        { error: "Both type and query are required." },
        { status: 400 }
      );
    }

    if (type === "region") {
      const cities = await ListingService.getCityAggregates(query);
      return NextResponse.json({ cities }, { status: 200 });
    } else if (type === "city") {
      const neighborhoods = await ListingService.getNeighborhoodAggregates(
        query
      );
      return NextResponse.json({ neighborhoods }, { status: 200 });
    }

    return NextResponse.json(
      { error: "Invalid type parameter." },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error fetching cities:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
