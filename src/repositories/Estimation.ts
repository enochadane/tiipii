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

  static async getAllEstimationsByAPropertyId(propertyId: string) {
    return db
      .select()
      .from(estimations)
      .where(eq(estimations.propertyId, propertyId));
  }

  static async updateEstimation(
    estimationId: string,
    updates: Record<string, any>
  ) {
    return db
      .update(estimations)
      .set(updates)
      .where(eq(estimations.id, estimationId));
  }
}

export default EstimationRepository;
