import { db } from "@/db";
import { listings } from "@/db/schemas/listings";
import { eq, and, isNull, inArray, sql } from "drizzle-orm";

class ListingRepository {
  static async getNeighborhoodAggregates(city: string) {
    const lowerCity = city.toLowerCase();
    const neighborhoods = await db
      .select({
        neighborhood: listings.neighborhood,
        listingCount: sql`COUNT(*)`.as("listing_count"),
      })
      .from(listings)
      .where(
        and(
          isNull(listings.activeListingId),
          eq(sql`LOWER(${listings.city})`, lowerCity),
          sql`${listings.listDate} >= CURRENT_DATE - INTERVAL '45 days'`,
          inArray(sql`LOWER(${listings.lastStatus})`, ["ter", "exp"])
        )
      )
      .groupBy(listings.neighborhood)
      .orderBy(sql`listing_count DESC`);

    return neighborhoods;
  }
}

export default ListingRepository;
