import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { getSqftRange } from "@/utils/homeValueEstimator/getSqftRange";
import { getSixMonthsAgo } from "@/utils/homeValueEstimator/getSixMonthsAgo";
import { verifyAuthToken } from "@/services/authService";
import { AuthorizationError } from "@/utils/errors";
import { headers } from "next/headers";

const validateHomeDetails = (address: any, details: any) => {
  const requiredFields = [
    { name: "address.lat", value: address.lat },
    { name: "address.lng", value: address.lng },
    { name: "address.city", value: address.city },
    { name: "details.sqft", value: details.sqft },
    { name: "details.propertyType", value: details.propertyType },
    { name: "details.style", value: details.style },
    { name: "details.numBedrooms", value: details.numBedrooms },
    { name: "details.numBedroomsPlus", value: details.numBedroomsPlus },
    { name: "details.numBathrooms", value: details.numBathrooms },
    { name: "details.swimmingPool", value: details.swimmingPool },
    { name: "details.ravineLot", value: details.ravineLot },
  ];

  const missingFields = requiredFields
    .filter(
      (field) =>
        field.value === undefined || field.value === null || field.value === ""
    )
    .map((field) => field.name);

  if (missingFields.length > 0) {
    return { isValid: false, missingFields };
  }

  return { isValid: true };
};

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  console.log("API called");
  const requestHeaders = new Headers(request.headers);
  const headerList = headers();
  console.log("header method 1", requestHeaders.get("Authorization"));
  console.log("header method 2", headerList.get("Authorization"));

  const authHeader = request.headers.get("authorization");
  console.log("header method 3", authHeader);

  const { address, details }: HomeDetails = await request.json();

  const { isValid, missingFields } = validateHomeDetails(address, details);
  if (!isValid) {
    return NextResponse.json(
      {
        error: `Validation failed. Missing required fields: ${(
          missingFields as string[]
        ).join(", ")}`,
      },
      { status: 400 }
    );
  }

  const sqftRange = getSqftRange(Number(details.sqft));

  const minSoldDate = getSixMonthsAgo();
  const radiusValues = [1, 2, 5, 10, 20, 50];

  try {
    console.log("Auth Header in api: ", authHeader);
    const user = await verifyAuthToken(authHeader);
    console.log("auth user", user);

    const propertyTypesArray = details.propertyType
      .split(",")
      .map((type) => type.trim());

    const paramsObj: { [key: string]: string } = {
      lastStatus: "Sld",
      aggregates: "lastStatus",
      status: "U",
      type: "sale",
      lat: address.lat.toString(),
      long: address.lng.toString(),
      city: address.city,
      minBedrooms: details.numBedrooms.toString(),
      minBaths: details.numBathrooms.toString(),
      style: details.style.toString(),
      minBedroomsPlus: details.numBedroomsPlus.toString(),
      minSoldDate,
    };

    if (Number(details.sqft) >= 1500) {
      paramsObj.minSqft = sqftRange.min.toString();
      paramsObj.maxSqft = sqftRange.max.toString();
    }

    const params = new URLSearchParams(paramsObj);

    propertyTypesArray.forEach((type) => {
      params.append("propertyType", type);
    });

    for (const radius of radiusValues) {
      params.set("radius", radius.toString());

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
      let filteredListings = data.listings;

      if (Number(details.sqft) < 1500) {
        filteredListings = filteredListings.filter((listing: any) => {
          const listingSqft = listing.details.sqft
            ? listing.details.sqft.split("-")
            : [];
          const upperSqft = listingSqft[1] ? Number(listingSqft[1]) : 0;

          return !listing.details.sqft || upperSqft <= 1500;
        });
      }

      if (filteredListings.length >= 3) {
        const soldPrices = filteredListings.map(
          (listing: any) => listing.soldPrice
        );
        const totalSoldPrice = soldPrices.reduce(
          (acc: number, price: number) => acc + price,
          0
        );
        let averageSoldPrice =
          soldPrices.length > 0 ? totalSoldPrice / soldPrices.length : null;
        let minSoldPrice;
        let maxSoldPrice;

        if (averageSoldPrice) {
          minSoldPrice = averageSoldPrice * 0.94;
          maxSoldPrice = averageSoldPrice * 1.06;
        }

        if (details.swimmingPool) {
          minSoldPrice = minSoldPrice ? minSoldPrice * 1.06 : null;
          averageSoldPrice = averageSoldPrice ? averageSoldPrice * 1.075 : null;
          maxSoldPrice = maxSoldPrice ? maxSoldPrice * 1.1 : null;
        }

        if (details.ravineLot) {
          minSoldPrice = minSoldPrice ? minSoldPrice * 1.02 : null;
          averageSoldPrice = averageSoldPrice ? averageSoldPrice * 1.04 : null;
          maxSoldPrice = maxSoldPrice ? maxSoldPrice * 1.06 : null;
        }

        return NextResponse.json(
          {
            minSoldPrice,
            maxSoldPrice,
            averageSoldPrice,
            listings: filteredListings,
          },
          { status: 200 }
        );
      }
    }
    return NextResponse.json(
      { message: "Only few or no comparables found." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
