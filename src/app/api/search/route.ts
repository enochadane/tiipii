import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  try {
    const filters = await request.json();

    const paramsObj: { [key: string]: string } = {
      pageNum: filters.page ? filters.page.toString() : "1",
      resultsPerPage: filters.resultsPerPage
        ? filters.resultsPerPage.toString()
        : "96",
      ...(filters.minBedrooms !== undefined && {
        minBedrooms: filters.minBedrooms.toString(),
      }),
      ...(filters.minListPrice !== undefined && {
        minPrice: filters.minListPrice.toString(),
      }),
      ...(filters.maxListPrice !== undefined && {
        maxPrice: filters.maxListPrice.toString(),
      }),
      ...(filters.listDate !== undefined && {
        minListDate: filters.listDate.toString(),
      }),
      ...(filters.sortBy !== undefined && {
        sortBy: filters.sortBy.toString(),
      }),
    };

    const params = new URLSearchParams(paramsObj);

    if (filters.city) {
      params.append("city", filters.city);
    }

    if (filters.type && Array.isArray(filters.type)) {
      filters.type.forEach((typeValue: string) => {
        params.append("type", typeValue);
      });
    }

    if (filters.propertyType && Array.isArray(filters.propertyType)) {
      filters.propertyType.forEach((propertyType: string) => {
        const propertyTypeValues = propertyType.split(",");
        propertyTypeValues.forEach((propertyTypeValue: string) => {
          params.append("propertyType", propertyTypeValue.trim());
        });
      });
    }

    if (filters.status && Array.isArray(filters.status)) {
      filters.status.forEach((statusValue: string) => {
        params.append("status", statusValue);
      });
    }

    if (filters.lastStatus && Array.isArray(filters.lastStatus)) {
      filters.lastStatus.forEach((lastStatusValue: string) => {
        params.append("lastStatus", lastStatusValue);
      });
    }

    if (filters.neighborhood && Array.isArray(filters.neighborhood)) {
      filters.neighborhood.forEach((neighborhoodValue: string) => {
        params.append("neighborhood", neighborhoodValue);
      });
    }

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
    console.error("Error fetching listings:", error);
    return NextResponse.json(
      { error: "Error fetching listings." },
      { status: 500 }
    );
  }
};
