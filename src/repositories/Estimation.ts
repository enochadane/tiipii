import { db } from "@/db";
import { estimations } from "@/db/schemas/estimations";

class EstimationRepository {
  static async saveEstimation(estimationData: any) {
    return db.insert(estimations).values(estimationData).returning();
  }
}

export default EstimationRepository;
