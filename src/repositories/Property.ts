import { asc, count, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { properties } from "@/db/schemas/properties";
import { estimations } from "@/db/schemas/estimations";

class PropertyRepository {
  static async getPropertyById(propertyId: string) {
    return db.select().from(properties).where(eq(properties.id, propertyId));
  }

  static async getPropertyByIdWithEstimations(propertyId: string) {
    return (db.query as any).properties.findFirst({
      where: eq(properties.id, propertyId),
      with: {
        estimations: true,
      },
    });
  }

  static async saveProperty(propertyData: any) {
    return db.insert(properties).values(propertyData).returning();
  }

  static async getPropertiesWithEstimations(
    userId: string,
    limit: number,
    offset: number,
    sortOrder: string
  ) {
    const orderDirection = sortOrder === "desc" ? desc : asc;

    const propertyData = await db
      .select()
      .from(properties)
      .where(eq(properties.userId, userId))
      .orderBy(orderDirection(properties.createdAt))
      .limit(limit)
      .offset(offset);

    const propertyIds = propertyData.map((p) => p.id);

    const estimationData = await db
      .select()
      .from(estimations)
      .where(inArray(estimations.propertyId, propertyIds));

    const propertiesWithEstimations = propertyData.map((property) => ({
      ...property,
      estimations: estimationData.filter((e) => e.propertyId === property.id),
    }));

    return propertiesWithEstimations;
  }

  static async getTotalCount(userId: string) {
    const [{ totalCount }] = await db
      .select({ totalCount: count() })
      .from(properties)
      .where(eq(properties.userId, userId));

    return totalCount;
  }

  static async updateProperty(
    propertyId: string,
    updates: Record<string, any>
  ) {
    return db
      .update(properties)
      .set(updates)
      .where(eq(properties.id, propertyId));
  }

  static async deleteProperty(propertyId: string) {
    return db
      .delete(properties)
      .where(eq(properties.id, propertyId))
      .returning();
  }
}

export default PropertyRepository;
