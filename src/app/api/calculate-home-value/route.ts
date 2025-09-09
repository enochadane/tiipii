import { NextRequest, NextResponse } from "next/server";
import { HomeDetails } from "@/types/homeValueEstimate";
import { verifyAuthToken } from "@/services/authService";
import { AuthorizationError } from "@/utils/errors";
import { headers } from "next/headers";
import EstimationService from "@/services/estimationService";

const validateHomeDetails = (address: any, details: any) => {
  const requiredFields = [
    { name: "address.lat", value: address.lat },
    { name: "address.lng", value: address.lng },
    { name: "address.city", value: address.city },
    // { name: "address.area", value: address.area },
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
  console.log("--- calculate-home-value-route-post ---");
  console.log(JSON.stringify(request.json(), null, 2));
  const headerList = headers();

  const authHeader = headerList.get("Authorization");

  const { address, details }: HomeDetails = await request.json();

  try {
    const user = await verifyAuthToken(authHeader);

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
    console.log(JSON.stringify(address, null, 2));
    console.log(JSON.stringify(details, null, 2));

    const result = await EstimationService.calculateEstimate(address, details);

    if ("message" in result) {
      return NextResponse.json(result, { status: 200 });
    }

    const { minPrice, maxPrice, averagePrice, listings, mlsNumbers } = result;

    await EstimationService.processAndSaveData(
      address,
      details,
      { minPrice, maxPrice, averagePrice, listings: mlsNumbers },
      (user as any).email
    );

    return NextResponse.json(
      { minPrice, maxPrice, averagePrice, listings },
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
