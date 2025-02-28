import { verifyAuthToken } from "@/services/authService";
import EstimationService from "@/services/estimationService";
import PropertyService from "@/services/propertyService";
import { AuthorizationError } from "@/utils/errors";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const headerList = headers();
  const authHeader = headerList.get("Authorization");
  try {
    await verifyAuthToken(authHeader);

    const { searchParams } = new URL(request.url);

    const propertyId = searchParams.get("propertyId");

    if (!propertyId) {
      return NextResponse.json(
        {
          message: "propertyId param is required.",
        },
        { status: 400 }
      );
    }

    const { address, details } = await PropertyService.getPropertyById(
      propertyId
    );

    const { minPrice, maxPrice, averagePrice, mlsNumbers } =
      await EstimationService.calculateEstimate(address, details);

    await EstimationService.saveEstimation(propertyId, {
      minPrice,
      maxPrice,
      averagePrice,
      listings: mlsNumbers,
    });

    return NextResponse.json(
      {
        message: "Estimation created successfully.",
        minPrice,
        maxPrice,
        averagePrice,
        listings: mlsNumbers,
      },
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
