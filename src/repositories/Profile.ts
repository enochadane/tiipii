import { db } from "@/db";
import { profiles } from "@/db/schemas/profiles";
import { eq } from "drizzle-orm";

class ProfileRepository {
  static async getUserIdByEmail(email: string) {
    return db
      .select({ id: profiles.id })
      .from(profiles)
      .where(eq(profiles.email, email));
  }
}

export default ProfileRepository;
