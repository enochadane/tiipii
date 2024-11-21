import ProfileRepository from "@/repositories/Profile";

class ProfileService {
  static async getUserIdByEmail(email: string) {
    try {
      return ProfileRepository.getUserIdByEmail(email);
    } catch (error) {
      console.log("Error fetching user profile: ", error);
      throw error;
    }
  }
}

export default ProfileService;
