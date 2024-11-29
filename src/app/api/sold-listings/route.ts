import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { verifyAuthToken } from "@/services/authService";
import { AuthorizationError } from "@/utils/errors";

export async function GET(request: NextRequest) {
  const headerList = headers();
  const authHeader = headerList.get("Authorization");

  try {
    await verifyAuthToken(authHeader);

    const { searchParams } = new URL(request.url);

    const mlsNumbers = searchParams.getAll("mlsNumber");

    if (mlsNumbers.length === 0) {
      return NextResponse.json(
        { error: "No mlsNumber parameters provided." },
        { status: 400 }
      );
    }

    const params = new URLSearchParams({
      lastStatus: "Sld",
      aggregates: "lastStatus",
      status: "U",
      type: "sale",
    });
    mlsNumbers.forEach((mlsNumber) => params.append("mlsNumber", mlsNumber));

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_REPLIERS_API}/listings?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": `${process.env.NEXT_PUBLIC_REPLIERS_API_KEY}`,
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        {
          error: "Failed to fetch data.",
          details: errorData,
        },
        { status: response.status }
      );
    }

    console.log(response, "response");
    console.log(await response.json(), "awaited res");

    const data = await response.json();

    return NextResponse.json(data, { status: 200 });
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
