import { AuthorizationError } from "@/utils/errors";
import { readFileSync } from "fs";
import path from "path";

import jwt from "jsonwebtoken";
import jwkToPem from "jwk-to-pem";

export const verifyAuthToken = async (authHeader: string | null) => {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AuthorizationError("Unauthorized: No token provided");
  }
  console.log("token verifier");

  try {
    const data = readFileSync(
      path.join(process.cwd(), "src", "jwks.json"),
      "utf-8"
    );

    const idToken = authHeader.split(" ")[1];

    const pem = jwkToPem(JSON.parse(data));

    const auth = jwt.verify(idToken, pem, { algorithms: ["RS256"] });

    return auth;
  } catch (error) {
    console.log("Error verifying token: ", error);
    throw new AuthorizationError("Unauthorized: Invalid token");
  }
};
