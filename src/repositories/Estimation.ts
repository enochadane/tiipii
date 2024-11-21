import { eq } from "drizzle-orm";
import { db } from "@/db";
import { estimations } from "@/db/schemas/estimations";

class EstimationRepository {
  static async saveEstimation(estimationData: any) {
    return db.insert(estimations).values(estimationData).returning();
  }

  static async getEstimations(
    propertyId: string,
    limit: number,
    offset: number
  ) {
    return db
      .select()
      .from(estimations)
      .where(eq(estimations.propertyId, propertyId))
      .limit(limit)
      .offset(offset);
  }
}

export default EstimationRepository;
