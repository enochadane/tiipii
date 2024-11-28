import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest): Promise<NextResponse> => {
  const city = req.nextUrl.searchParams.get("city");

  if (!city) {
    return NextResponse.json(
      { error: "City parameter is required." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_REPLIERS_API}/listings?city=${city}&aggregates=address.neighborhood`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
        },
      }
    );
    const data = await response.json();

    if (response.ok) {
      const neighborhoods = data.aggregates?.address?.neighborhood || {};
      return NextResponse.json({ neighborhoods, status: response.status });
    }

    return NextResponse.json(
      { error: "Error fetching neighborhoods." },
      { status: response.status }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch neighborhoods." },
      { status: 500 }
    );
  }
};
