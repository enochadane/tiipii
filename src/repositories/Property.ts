import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { properties } from "@/db/schemas/properties";
import { estimations } from "@/db/schemas/estimations";

class PropertyRepository {
  static async getPropertyById(propertyId: string) {
    return db.select().from(properties).where(eq(properties.id, propertyId));
  }

  static async saveProperty(propertyData: any) {
    return db.insert(properties).values(propertyData).returning();
  }

  static async getPropertiesWithEstimations(
    userId: string,
    limit: number,
    offset: number
  ) {
    const rows = await db
      .select({
        properties: properties,
        estimations: estimations,
      })
      .from(properties)
      .leftJoin(estimations, eq(properties.id, estimations.propertyId))
      .where(eq(properties.userId, userId))
      .limit(limit)
      .offset(offset);

    const propertiesWithEstimations = rows.reduce((acc: any[], row) => {
      const existingProperty = acc.find((p) => p.id === row.properties.id);

      if (existingProperty) {
        existingProperty.estimations.push(row.estimations);
      } else {
        acc.push({
          ...row.properties,
          estimations: row.estimations ? [row.estimations] : [],
        });
      }

      return acc;
    }, []);

    return propertiesWithEstimations;
  }

  static async getTotalCount(userId: string) {
    const [{ totalCount }] = await db
      .select({ totalCount: count() })
      .from(properties)
      .where(eq(properties.userId, userId));

    return totalCount;
  }
}

export default PropertyRepository;
