import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { verifyAuthToken } from "@/services/authService";
import { AuthorizationError } from "@/utils/errors";
import ListingService from "@/services/listingService";

export async function GET(request: NextRequest) {
  const headerList = headers();
  const authHeader = headerList.get("Authorization");

  try {
    await verifyAuthToken(authHeader);

    const { searchParams } = new URL(request.url);

    const mlsNumbersParam = searchParams.get("mlsNumbers");
    const mlsNumbers = mlsNumbersParam
      ? mlsNumbersParam.split(",").map((mlsNumber) => mlsNumber.trim())
      : [];

    const lastStatus = searchParams.get("lastStatus");
    const status = searchParams.get("status");
    const type = searchParams.get("type");
    const minUpdatedOn = searchParams.get("minUpdatedOn");
    const maxUpdatedOn = searchParams.get("maxUpdatedOn");
    const sortField = searchParams.get("sortField") || "updatedAt";
    const sortOrder =
      searchParams.get("sortOrder")?.toLowerCase() === "asc" ? "asc" : "desc";

    const pageSize = parseInt(searchParams.get("pageSize") || "10", 10);
    const pageNumber = parseInt(searchParams.get("pageNumber") || "1", 10);

    const { totalCount, listings } = await ListingService.getListings({
      mlsNumbers,
      lastStatus,
      status,
      type,
      minUpdatedOn,
      maxUpdatedOn,
      sortField,
      sortOrder,
      pageSize,
      pageNumber,
    });

    return NextResponse.json(
      {
        meta: {
          pageNumber,
          pageSize,
          totalCount,
        },
        listings,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Error fetching data." },
      { status: 500 }
    );
  }
}
