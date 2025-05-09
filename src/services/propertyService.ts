import PropertyRepository from "@/repositories/Property";
import ProfileService from "@/services/profileService";
import {
  mapPropertyData,
  reverseMapPropertyData,
} from "@/utils/mapPropertyData";

class PropertyService {
  static async getPropertyById(propertyId: string) {
    try {
      const [property] = await PropertyRepository.getPropertyById(propertyId);
      return mapPropertyData(property);
    } catch (error) {
      console.log("Error Fetching Property: ", error);
      throw error;
    }
  }

  static async getPropertyByIdWithEstimations(propertyId: string) {
    try {
      const property =
        await PropertyRepository.getPropertyByIdWithEstimations(propertyId);
      return property;
    } catch (error) {
      console.log("Error Fetching Property with Estimations: ", error);
      throw error;
    }
  }

  static async saveProperty(address: any, details: any, userEmail: string) {
    const propertyData: any = reverseMapPropertyData(address, details);

    try {
      const [user] = await ProfileService.getUserIdByEmail(userEmail);
      propertyData.userId = user.id;
      return PropertyRepository.saveProperty(propertyData);
    } catch (error) {
      console.log("Error Saving Property: ", error);
      throw error;
    }
  }

  static async getProperties(
    userEmail: string,
    pageSize = 10,
    pageNumber = 1,
    sortOrder: string = "asc"
  ) {
    try {
      const [user] = await ProfileService.getUserIdByEmail(userEmail);

      const offset = (pageNumber - 1) * pageSize;

      const totalCount = await PropertyRepository.getTotalCount(user.id);
      const properties = await PropertyRepository.getPropertiesWithEstimations(
        user.id,
        pageSize,
        offset,
        sortOrder
      );

      return { totalCount, properties };
    } catch (error) {
      console.log("Error Fetching Properties: ", error);
      throw error;
    }
  }

  static async updateProperty(propertyId: string, address: any, details: any) {
    try {
      const updates = reverseMapPropertyData(address, details);
      return PropertyRepository.updateProperty(propertyId, updates);
    } catch (error) {
      console.log("Error updating Property: ", error);
      throw error;
    }
  }

  static async deleteProperty(propertyId: string) {
    try {
      return PropertyRepository.deleteProperty(propertyId);
    } catch (error) {
      console.error("Error deleting property: ", error);
      throw error;
    }
  }
}

export default PropertyService;
