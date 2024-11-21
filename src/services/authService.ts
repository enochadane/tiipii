import { verifyCognitoToken } from "@/utils/auth/cognitoVerifier";
import { AuthorizationError } from "@/utils/errors";

export const verifyAuthToken = async (authHeader: string | null) => {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AuthorizationError("Unauthorized: No token provided");
  }

  const idToken = authHeader.split(" ")[1];

  try {
    const payload = await verifyCognitoToken(idToken);
    return payload;
  } catch (error) {
    throw new AuthorizationError("Unauthorized: Invalid token");
  }
};
