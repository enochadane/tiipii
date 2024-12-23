import {
  eq,
  and,
  isNull,
  sql,
  ne,
  or,
  inArray,
  asc,
  desc,
  gte,
  lte,
  count,
} from "drizzle-orm";
import { db } from "@/db";
import { listings, lower } from "@/db/schemas/listings";
import { ListingQueryParams } from "@/types/listings";
import { logTotalTime } from "@/utils/timeLogs";

class ListingRepository {
  static async getListings(params: ListingQueryParams) {
    const startTime = Date.now();
    const {
      mlsNumbers = [],
      lastStatus,
      status,
      type,
      minUpdatedOn,
      maxUpdatedOn,
      sortField,
      sortOrder,
      pageSize,
      pageNumber,
    } = params;

    const offset = (pageNumber - 1) * pageSize;
    const orderDirection = sortOrder === "desc" ? desc : asc;
    let sortingField = listings.updatedAt;
    if (sortField === "updatedOn") {
      sortingField = listings.updatedAt;
    }

    const conditions = [];

    if (mlsNumbers.length > 0) {
      conditions.push(inArray(listings.mlsNumber, mlsNumbers));
    }

    if (lastStatus) {
      conditions.push(eq(lower(listings.lastStatus), lastStatus.toLowerCase()));
    }
    if (status) {
      conditions.push(eq(lower(listings.status), status.toLowerCase()));
    }
    if (type) {
      conditions.push(eq(lower(listings.type), type.toLowerCase()));
    }
    if (minUpdatedOn) {
      const formattedDate = minUpdatedOn.replace(" ", "T") + "Z";
      const parsedDate = new Date(formattedDate);
      if (isNaN(parsedDate.getTime())) {
        throw new Error("Invalid minUpdatedOn date format.");
      }
      conditions.push(gte(listings.updatedAt, parsedDate));
    }
    if (maxUpdatedOn) {
      const formattedDate = maxUpdatedOn.replace(" ", "T") + "Z";
      const parsedDate = new Date(formattedDate);
      if (isNaN(parsedDate.getTime())) {
        throw new Error("Invalid maxUpdatedOn date format.");
      }
      conditions.push(lte(listings.updatedAt, parsedDate));
    }

    const getStartTime = Date.now();
    const data = await db
      .select()
      .from(listings)
      .where(conditions.length > 0 ? and(...conditions) : sql`TRUE`)
      .orderBy(orderDirection(sortingField))
      .limit(pageSize)
      .offset(offset);

    logTotalTime(getStartTime, "Get listings");

    const { totalCount } = await ListingRepository.getListingCount(conditions);

    logTotalTime(startTime, "All Query");
    return {
      data,
      count: totalCount,
    };
  }

  static async getListingCount(conditions: any) {
    const startTime = Date.now();
    const [{ totalCount }] = await db
      .select({
        totalCount: count(),
      })
      .from(listings)
      .where(and(...conditions));

    logTotalTime(startTime, "Get count");

    return { totalCount };
  }

  static async getCityAggregates(region: string) {
    const lowerRegion = region.toLowerCase();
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
          eq(sql`LOWER(${listings.area})`, lowerRegion),
          sql`${listings.listDate} >= CURRENT_DATE - INTERVAL '90 days'`,
          eq(lower(listings.type), "sale"),
          ne(lower(listings.propertyType), "condo apt")
        )
      )
      .groupBy(listings.city)
      .orderBy(sql`listing_count DESC`);

    return cities;
  }

  static async getNeighborhoodAggregates(city: string) {
    const lowerCity = city.toLowerCase();
    const neighborhoods = await db
      .select({
        neighborhood: listings.neighborhood,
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
          eq(sql`LOWER(${listings.city})`, lowerCity),
          sql`${listings.listDate} >= CURRENT_DATE - INTERVAL '90 days'`,
          eq(lower(listings.type), "sale"),
          ne(lower(listings.propertyType), "condo apt")
        )
      )
      .groupBy(listings.neighborhood)
      .orderBy(sql`listing_count DESC`);

    return neighborhoods;
  }
}

export default ListingRepository;
