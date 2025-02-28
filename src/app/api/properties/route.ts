import { verifyAuthToken } from "@/services/authService";
import PropertyService from "@/services/propertyService";
import { AuthorizationError } from "@/utils/errors";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  const headerList = headers();
  const authHeader = headerList.get("Authorization");
  try {
    const user: any = await verifyAuthToken(authHeader);

    const { searchParams } = new URL(request.url);

    const pageSize = parseInt(searchParams.get("pageSize") || "10", 10);
    const pageNumber = parseInt(searchParams.get("pageNumber") || "1", 10);
    const sortOrder = searchParams.get("sortOrder") || "asc";

    const { totalCount, properties } = await PropertyService.getProperties(
      user.email,
      pageSize,
      pageNumber,
      sortOrder
    );

    return NextResponse.json(
      {
        meta: {
          pageNumber,
          pageSize,
          totalCount,
        },
        properties,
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
