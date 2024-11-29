import { db } from "@/db";
import { listings, lower } from "@/db/schemas/listings";
import { eq, and, isNull, sql, ne, or } from "drizzle-orm";

class ListingRepository {
  static async getCityAggregates(city: string) {
    const lowerCity = city.toLowerCase();
    const cities = await db
      .select({
        city: listings.city,
        listingCount: sql`COUNT(*)`.as("listing_count"),
        mlsNumbers: sql`ARRAY_AGG(${listings.mlsNumber})`.as("mls_numbers"),
      })
      .from(listings)
      .where(
        and(
          or(
            eq(lower(listings.lastStatus), "ter"),
            eq(lower(listings.lastStatus), "exp")
          ),
          isNull(listings.activeListingId),
          eq(sql`LOWER(${listings.area})`, lowerCity),
          sql`${listings.listDate} >= CURRENT_DATE - INTERVAL '90 days'`,
          eq(lower(listings.type), "sale"),
          ne(lower(listings.propertyType), "condo apt")
        )
      )
      .groupBy(listings.city)
      .orderBy(sql`listing_count DESC`);

    return cities;
  }
}

export default ListingRepository;
