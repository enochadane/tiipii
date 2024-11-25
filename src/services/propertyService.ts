import PropertyRepository from "@/repositories/Property";
import ProfileService from "@/services/profileService";
import { mapPropertyData } from "@/utils/mapPropertyData";

type PropertyData = {
  lat: any;
  lng: any;
  city: any;
  fullAddress: any;
  zip: any;
  sqft: any;
  propertyType: any;
  style: any;
  lotWidth: any;
  lotDepth: any;
  numBedrooms: any;
  numBedroomsPlus: any;
  numBathrooms: any;
  numBathroomsPlus: any;
  basementFinished: any;
  yearBuilt: any;
  swimmingPool: any;
  ravineLot: any;
  userId?: string;
};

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

  static async saveProperty(address: any, details: any, userEmail: string) {
    const propertyData: PropertyData = {
      lat: address.lat,
      lng: address.lng,
      city: address.city,
      fullAddress: address.fullAddress,
      zip: address.zip,
      sqft: details.sqft,
      propertyType: details.propertyType,
      style: details.style,
      lotWidth: details.lotWidth,
      lotDepth: details.lotDepth,
      numBedrooms: details.numBedrooms,
      numBedroomsPlus: details.numBedroomsPlus,
      numBathrooms: details.numBathrooms,
      numBathroomsPlus: details.numBathroomsPlus,
      basementFinished: details.basementFinished,
      yearBuilt: details.yearBuilt,
      swimmingPool: details.swimmingPool,
      ravineLot: details.ravineLot,
    };

    try {
      const [user] = await ProfileService.getUserIdByEmail(userEmail);
      propertyData.userId = user.id;
      return PropertyRepository.saveProperty(propertyData);
    } catch (error) {
      console.log("Error Saving Property: ", error);
      throw error;
    }
  }

  static async getProperties(userEmail: string, pageSize = 10, pageNumber = 1) {
    try {
      const [user] = await ProfileService.getUserIdByEmail(userEmail);

      const offset = (pageNumber - 1) * pageSize;

      const totalCount = await PropertyRepository.getTotalCount(user.id);
      const properties = await PropertyRepository.getPropertiesWithEstimations(
        user.id,
        pageSize,
        offset
      );

      return { totalCount, properties };
    } catch (error) {
      console.log("Error Fetching Properties: ", error);
      throw error;
    }
  }
}

export default PropertyService;
