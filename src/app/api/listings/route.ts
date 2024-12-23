import { NextRequest, NextResponse } from "next/server";
import ListingService from "@/services/listingService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const mlsNumbersParam = searchParams.get("mlsNumbers");
    const mlsNumbers = mlsNumbersParam
      ? mlsNumbersParam.split(",").map((mlsNumber) => mlsNumber.trim())
      : [];

    const lastStatus = searchParams.get("lastStatus");
    const status = searchParams.get("status");
    const type = searchParams.get("type");
    const minUpdatedAt = searchParams.get("minUpdatedAt");
    const maxUpdatedAt = searchParams.get("maxUpdatedAt");
    const sortOrder =
      searchParams.get("sortOrder")?.toLowerCase() === "desc" ? "desc" : "asc";

    const pageSize = parseInt(searchParams.get("pageSize") || "10", 10);
    const cursor = searchParams.get("cursor");

    const { nextCursor, listings } = await ListingService.getListings({
      mlsNumbers,
      lastStatus,
      status,
      type,
      minUpdatedAt,
      maxUpdatedAt,
      sortOrder,
      pageSize,
      cursor,
    });

    return NextResponse.json(
      {
        meta: {
          nextCursor,
          pageSize,
          hasMore: listings.length === pageSize,
        },
        listings,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Error fetching data." },
      { status: 500 }
    );
  }
}
