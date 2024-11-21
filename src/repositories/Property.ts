import { db } from "@/db";
import { properties } from "@/db/schemas/properties";

class PropertyRepository {
  static async saveProperty(propertyData: any) {
    return db.insert(properties).values(propertyData).returning({
      id: properties.id,
    });
  }
}

export default PropertyRepository;
