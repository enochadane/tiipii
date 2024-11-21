import { verifyCognitoToken } from "@/utils/auth/cognitoVerifier";
import { AuthorizationError } from "@/utils/errors";

export const verifyAuthToken = async (authHeader: string | null) => {
  console.log("auth header", authHeader);
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AuthorizationError("Unauthorized: No token provided");
  }

  const idToken = authHeader.split(" ")[1];
  console.log(idToken, "id token");
  try {
    console.log("calling the verify cogntito token function");
    const payload = await verifyCognitoToken(idToken);
    return payload;
  } catch (error) {
    throw new AuthorizationError("Unauthorized: Invalid token");
  }
};
