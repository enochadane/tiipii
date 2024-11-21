import { NextRequest, NextResponse } from "next/server";
import { verifyCognitoToken } from "@/utils/auth/cognitoVerifier";

export default async function middleware(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  console.log("Auth Header: ", authHeader);
  console.log("Headers: ", request.headers);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { message: "Unauthorized: No token provided" },
      { status: 401 }
    );
  }

  const idToken = authHeader.split(" ")[1];

  try {
    const payload = await verifyCognitoToken(idToken);
    console.log("Verified Token Payload:", payload);

    request.headers.set("user", JSON.stringify(payload));

    return NextResponse.next();
  } catch (err) {
    console.error("Token verification failed:", err);
    return NextResponse.json(
      { message: "Unauthorized: Invalid token" },
      { status: 401 }
    );
  }
}

export const config = {
  matcher: "/api/calculate-home-value",
};
