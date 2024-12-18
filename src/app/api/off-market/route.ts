import { NextRequest, NextResponse } from "next/server";
import OffMarketSaleService from "@/services/offMarketSaleService";
import { OptionType } from "@/types/offMarket";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const {
    harvastUserId,
    searchType,
    query,
    listingsCountPaidFor,
    price,
    options,
  } = await request.json();

  let region;
  let city;

  if (searchType === "region") {
    region = query;
  } else if (searchType === "city") {
    city = query;
  }

  const filteredOptions = options.map((option: OptionType) => option.value);

  try {
    await OffMarketSaleService.createOffMarketSales({
      harvastUserId,
      region,
      city,
      listingsCountPaidFor,
      price,
      options: filteredOptions,
    });

    return NextResponse.json(
      {
        message: "Off Market Sales successfully saved!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  const { searchParams } = new URL(request.url);
  const harvastUserId = searchParams.get("harvastUserId");

  if (!harvastUserId) {
    return NextResponse.json(
      { error: "harvastUserId param is required." },
      { status: 400 }
    );
  }

  try {
    const offMarketData = await OffMarketSaleService.getOffMarketSalesByUser(
      harvastUserId
    );

    return NextResponse.json(
      {
        offMarketData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
