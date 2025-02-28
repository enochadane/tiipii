import { NextRequest, NextResponse } from "next/server";
import ListingService from "@/services/listingService";

function parseDate(dateStr: string): Date | null {
  const formattedDateStr = dateStr.replace(" ", "T") + "Z";
  const parsedDate = new Date(formattedDateStr);
  return isNaN(parsedDate.getTime()) ? null : parsedDate;
}

function validateQueryParams(params: URLSearchParams) {
  const mlsNumbersParam = params.get("mlsNumbers");
  if (mlsNumbersParam && !/^[\w, ]*$/.test(mlsNumbersParam)) {
    return new Error("Invalid mlsNumbers format.");
  }

  const status = params.get("status");
  if (status && !["a", "u"].includes(status.toLowerCase())) {
    return new Error("Invalid status value. It should be 'A' or 'U'.");
  }

  const type = params.get("type");
  if (type && !["sale", "lease"].includes(type.toLowerCase())) {
    return new Error("Invalid type value. It should be 'sale' or 'lease'.");
  }

  const minUpdatedAt = params.get("minUpdatedAt");
  const maxUpdatedAt = params.get("maxUpdatedAt");

  if (minUpdatedAt && !parseDate(minUpdatedAt)) {
    return new Error(
      "Invalid minUpdatedAt date format. It should be in 'YYYY-MM-DD hh:mm:ss' format."
    );
  }

  if (maxUpdatedAt && !parseDate(maxUpdatedAt)) {
    return new Error(
      "Invalid maxUpdatedAt date format. It should be in 'YYYY-MM-DD hh:mm:ss' format."
    );
  }

  const sortOrder = params.get("sortOrder");
  if (sortOrder && !["asc", "desc"].includes(sortOrder.toLowerCase())) {
    return new Error("Invalid sortOrder value. It should be 'asc' or 'desc'.");
  }

  const pageSize = parseInt(params.get("pageSize") || "10", 10);
  if (isNaN(pageSize) || pageSize <= 0 || pageSize > 100) {
    return new Error(
      "Invalid pageSize value. It should be a positive integer between 1 and 100."
    );
  }

  const cursor = params.get("cursor");
  if (
    cursor &&
    !/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z)\|\d+$/.test(cursor)
  ) {
    return new Error("Invalid cursor format.");
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const validationError = validateQueryParams(searchParams);
    if (validationError) {
      return NextResponse.json(
        { error: validationError.message },
        { status: 400 }
      );
    }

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
