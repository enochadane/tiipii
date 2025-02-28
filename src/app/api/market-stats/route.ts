import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import MarketStatsService from "@/services/marketStatsService";
import { verifyAuthToken } from "@/services/authService";
import { AuthorizationError } from "@/utils/errors";

export async function GET(req: NextRequest) {
  const headerList = headers();
  const authHeader = headerList.get("Authorization");
  try {
    await verifyAuthToken(authHeader);

    const { searchParams } = new URL(req.url);
    const month = searchParams.get("month");

    const isValidMonth = /^\d{4}-(0[1-9]|1[0-2])$/.test(month || "");

    if (!month || !isValidMonth) {
      return NextResponse.json(
        {
          error:
            "Invalid or missing 'month' query parameter. Expected format: YYYY-MM",
        },
        { status: 400 }
      );
    }

    const marketStats = await MarketStatsService.getMarketStatsByMonth(month);

    if (!marketStats) {
      return NextResponse.json(
        { message: "Market stats not found for the given month" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: marketStats });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    console.error("Error fetching market stats: ", error);
    return NextResponse.json(
      { error: "An error occurred while fetching market stats" },
      { status: 500 }
    );
  }
}
