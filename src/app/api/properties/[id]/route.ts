import { NextRequest, NextResponse } from "next/server";
import { verifyAuthToken } from "@/services/authService";
import { AuthorizationError, NotFoundError } from "@/utils/errors";
import PropertyService from "@/services/propertyService";
import EstimationService from "@/services/estimationService";

export const PUT = async (
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> => {
  const authHeader = request.headers.get("Authorization");
  const propertyId = params.id;
  const { address, details } = await request.json();

  try {
    await verifyAuthToken(authHeader);

    const updatedProperty = await PropertyService.updateProperty(
      propertyId,
      address,
      details
    );

    if (!updatedProperty) {
      throw new NotFoundError("Property not found.");
    }

    const {
      address: savedAddress,
      details: savedDetails,
      timestamps,
    } = await PropertyService.getPropertyById(propertyId);

    const { minPrice, maxPrice, averagePrice, mlsNumbers } =
      await EstimationService.calculateEstimate(
        savedAddress,
        savedDetails,
        timestamps.createdAt
      );

    const estimations = await EstimationService.getAllEstimationsByAPropertyId(
      propertyId
    );

    for (const estimation of estimations) {
      const updatedEstimationData = {
        minPrice,
        maxPrice,
        averagePrice,
        listings: mlsNumbers,
      };

      await EstimationService.updateEstimation(
        estimation.id,
        updatedEstimationData
      );
    }

    return NextResponse.json(
      { message: "Property and Estimations updated successfully." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    if (error instanceof NotFoundError) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};

export const DELETE = async (
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> => {
  const authHeader = request.headers.get("Authorization");
  const propertyId = params.id;

  try {
    await verifyAuthToken(authHeader);

    const [deletedProperty] = await PropertyService.deleteProperty(propertyId);

    if (!deletedProperty) {
      throw new NotFoundError("Property not found.");
    }

    return NextResponse.json(
      { message: "Property and its estimations deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    if (error instanceof NotFoundError) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
