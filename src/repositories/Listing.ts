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
  lt,
  gt,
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
      minUpdatedAt,
      maxUpdatedAt,
      sortOrder,
      pageSize,
      cursor,
    } = params;

    const orderDirection = sortOrder === "desc" ? desc : asc;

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
    if (minUpdatedAt) {
      const formattedDate = minUpdatedAt.replace(" ", "T") + "Z";
      conditions.push(gte(listings.createdAt, new Date(formattedDate)));
    }
    if (maxUpdatedAt) {
      const formattedDate = maxUpdatedAt.replace(" ", "T") + "Z";
      conditions.push(lte(listings.createdAt, new Date(formattedDate)));
    }

    if (cursor) {
      const cursorId = parseInt(cursor, 10);
      conditions.push(
        sortOrder === "desc"
          ? lt(listings.id, cursorId)
          : gt(listings.id, cursorId)
      );
    }

    const data = await db
      .select()
      .from(listings)
      .where(and(...conditions))
      .orderBy(orderDirection(listings.id))
      .limit(pageSize);

    logTotalTime(startTime, "Get listings");

    const nextCursor = data.length
      ? `${data[sortOrder === "desc" ? 0 : data.length - 1].id}`
      : null;

    return {
      data,
      nextCursor,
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
          // sql`${listings.listDate} >= CURRENT_DATE - INTERVAL '90 days'`,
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
          // sql`${listings.listDate} >= CURRENT_DATE - INTERVAL '90 days'`,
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
