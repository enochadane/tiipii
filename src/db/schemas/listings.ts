import { sql } from "drizzle-orm";
import {
  pgTable,
  varchar,
  timestamp,
  doublePrecision,
  boolean,
  serial,
  index,
  text,
  integer,
  jsonb,
  geometry,
} from "drizzle-orm/pg-core";

export const listings = pgTable(
  "listings",
  {
    // Basic property fields
    id: serial().primaryKey(),
    mlsNumber: varchar("mls_number", { length: 255 }).notNull().unique(),
    resource: varchar("resource", { length: 255 }),
    status: varchar("status", { length: 50 }),
    type: varchar("type", { length: 50 }),
    listPrice: integer("list_price"),
    originalPrice: integer("original_price"),
    soldPrice: integer("sold_price"),
    listDate: timestamp("list_date"),
    soldDate: timestamp("sold_date"),
    lastStatus: varchar("last_status", { length: 50 }),
    assignment: varchar("assignment", { length: 50 }),

    // Address fields
    streetNumber: varchar("street_number", { length: 50 }),
    streetName: varchar("street_name", { length: 255 }),
    streetSuffix: varchar("street_suffix", { length: 10 }),
    streetDirection: varchar("street_direction", { length: 5 }),
    unitNumber: varchar("unit_number", { length: 50 }),
    zip: varchar("zip", { length: 10 }),
    area: varchar("area", { length: 100 }),
    city: varchar("city", { length: 100 }),
    state: varchar("state", { length: 100 }),
    country: varchar("country", { length: 100 }),
    neighborhood: varchar("neighborhood", { length: 255 }),
    district: varchar("district", { length: 100 }),
    majorIntersection: varchar("major_intersection", { length: 255 }),
    communityCode: varchar("community_code", { length: 255 }),

    // Map/Geolocation fields
    latitude: doublePrecision("latitude"),
    longitude: doublePrecision("longitude"),
    point: varchar("point", { length: 255 }),
    geom: geometry("geom", { type: "Point", srid: 4326 }),

    // Permissions
    displayAddressOnInternet: boolean("display_address_on_internet"),
    displayPublic: boolean("display_public"),
    displayInternetEntireListing: boolean("display_internet_entire_listing"),

    // Property Details
    numBathrooms: integer("num_bathrooms"),
    numBedrooms: integer("num_bedrooms"),
    propertyType: varchar("property_type", { length: 255 }),
    sqft: varchar("sqft", { length: 50 }),
    style: varchar("style", { length: 255 }),
    yearBuilt: varchar("year_built", { length: 50 }),
    class: varchar("class", { length: 255 }),
    brokerageName: varchar("brokerage_name", { length: 255 }),
    airConditioning: varchar("air_conditioning", { length: 255 }),
    basement: jsonb("basement"),
    basement1: varchar("basement1", { length: 255 }),
    basement2: varchar("basement2", { length: 255 }),
    centralVac: varchar("central_vac", { length: 255 }),
    den: boolean("den"),
    description: text("description"),
    elevator: varchar("elevator", { length: 255 }),
    exteriorConstruction1: varchar("exterior_construction1", { length: 255 }),
    exteriorConstruction2: varchar("exterior_construction2", { length: 255 }),
    extras: text("extras"),
    furnished: varchar("furnished", { length: 255 }),
    garage: varchar("garage", { length: 255 }),
    heating: varchar("heating", { length: 255 }),
    numBathroomsPlus: integer("num_bathrooms_plus"),
    numBedroomsPlus: integer("num_bedrooms_plus"),
    numFireplaces: boolean("num_fireplaces"),
    numParkingSpaces: integer("num_parking_spaces"),
    numRoomsPlus: integer("num_rooms_plus"),
    patio: varchar("patio", { length: 255 }),
    swimmingPool: varchar("swimming_pool", { length: 255 }),
    virtualTourUrl: varchar("virtual_tour_url", { length: 255 }),
    landAccessType: varchar("land_access_type", { length: 255 }),
    landSewer: varchar("land_sewer", { length: 255 }),
    viewType: varchar("view_type", { length: 255 }),
    zoningDescription: varchar("zoning_description", { length: 255 }),
    analyticsClick: varchar("analytics_click", { length: 255 }),
    moreInformationLink: varchar("more_information_link", { length: 255 }),
    alternateURLVideoLink: varchar("alternate_url_video_link", { length: 255 }),
    flooringType: varchar("flooring_type", { length: 255 }),
    foundationType: varchar("foundation_type", { length: 255 }),
    landscapeFeatures: text("landscape_features"),
    fireProtection: varchar("fire_protection", { length: 255 }),
    roofMaterial: varchar("roof_material", { length: 255 }),
    farmType: varchar("farm_type", { length: 255 }),
    zoningType: varchar("zoning_type", { length: 255 }),
    businessType: varchar("business_type", { length: 255 }),
    businessSubType: varchar("business_sub_type", { length: 255 }),
    landDisposition: varchar("land_disposition", { length: 255 }),
    storageType: varchar("storage_type", { length: 255 }),
    constructionStyleSplitLevel: varchar("construction_style_split_level", {
      length: 255,
    }),
    constructionStatus: varchar("construction_status", { length: 255 }),
    loadingType: varchar("loading_type", { length: 255 }),
    ceilingType: varchar("ceiling_type", { length: 255 }),
    liveStreamEventURL: varchar("live_stream_event_url", { length: 255 }),
    energuideRating: varchar("energuide_rating", { length: 255 }),
    amperage: varchar("amperage", { length: 255 }),
    sewer: varchar("sewer", { length: 255 }),
    familyRoom: boolean("family_room"),
    zoning: varchar("zoning", { length: 255 }),
    driveway: varchar("driveway", { length: 255 }),
    leaseTerms: varchar("lease_terms", { length: 255 }),
    centralAirConditioning: varchar("central_air_conditioning", {
      length: 255,
    }),
    certificationLevel: varchar("certification_level", { length: 255 }),
    energyCertification: varchar("energy_certification", { length: 255 }),
    parkCostMonthly: varchar("park_cost_monthly", { length: 255 }),
    commonElementsIncluded: varchar("common_elements_included", {
      length: 255,
    }),
    greenPropertyInformationStatement: varchar(
      "green_property_information_statement",
      { length: 255 }
    ),
    handicappedEquipped: varchar("handicapped_equipped", { length: 255 }),
    laundryLevel: varchar("laundry_level", { length: 255 }),
    numKitchens: integer("num_kitchens"),
    numKitchensPlus: integer("num_kitchens_plus"),
    sqftRange: varchar("sqft_range", { length: 255 }),
    numDrivewaySpaces: integer("num_driveway_spaces"),
    HOAFee: varchar("hoa_fee", { length: 255 }),
    HOAFee2: varchar("hoa_fee2", { length: 255 }),
    HOAFee3: varchar("hoa_fee3", { length: 255 }),
    waterSource: varchar("water_source", { length: 255 }),
    livingAreaMeasurement: varchar("living_area_measurement", { length: 255 }),
    waterfront: varchar("waterfront", { length: 255 }),

    // Images field as an array of strings
    images: varchar("images")
      .array()
      .default(sql`'{}'::varchar[]`),

    resoImages: jsonb("reso_images"),

    // Timestamps
    idxUpdated: timestamp("idx_updated").default(sql`now()`),
    listingUpdated: timestamp("listing_updated").default(sql`now()`),
    photosUpdated: timestamp("photos_updated"),
    conditionalExpiryDate: timestamp("conditional_expiry_date"),
    terminatedDate: timestamp("terminated_date"),
    suspendedDate: timestamp("suspended_date"),
    listingEntryDate: timestamp("listing_entry_date"),
    closedDate: timestamp("closed_date"),
    unavailableDate: timestamp("unavailable_date"),
    expiryDate: timestamp("expiry_date"),
    extensionEntryDate: timestamp("extension_entry_date"),
    possessionDate: timestamp("possession_date"),
    updatedOn: timestamp("updated_on"),

    // Wocketship fields
    activeListingId: integer("active_listing_id"),
    activeListingUpdatedAt: timestamp("active_listing_updated_at"),
    isNew: boolean("is_new").notNull().default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdateFn(() => new Date()),
    harvastValue: integer("harvast_value"),
  },
  (table) => {
    return {
      geomIdx: index("geom_idx").on(table.geom),
      activeListingIdIdx: index("active_listing_id_idx").on(
        table.activeListingId
      ),
      activeListingUpdatedAtIdx: index("active_listing_updated_at_idx").on(
        table.activeListingUpdatedAt
      ),
      isNewIdx: index("is_new_idx").on(table.isNew),
      mlsNumberIdx: index("mls_number_idx").on(table.mlsNumber),
      listPriceIdx: index("list_price_idx").on(table.listPrice),
      listDateIdx: index("list_date_idx").on(table.listDate),
      statusIdx: index("status_idx").on(table.status),
      lastStatusIdx: index("last_status_idx").on(table.lastStatus),
      typeIdx: index("type_idx").on(table.type),
      propertyTypeIdx: index("property_type_idx").on(table.propertyType),
      styleIdx: index("style_idx").on(table.style),
      cityIdx: index("city_idx").on(table.city),
      areaIdx: index("area_idx").on(table.area),
      neighborhoodIdx: index("neighborhood_idx").on(table.neighborhood),
      numBedroomsIdx: index("num_bedrooms_idx").on(table.numBedrooms),
      numBathroomsIdx: index("num_bathrooms_idx").on(table.numBathrooms),
      yearBuiltIdx: index("year_built_idx").on(table.yearBuilt),
      lowerLastStatusIdx: index("lower_last_status_idx").on(
        sql`LOWER(${table.lastStatus})`
      ),
      lowerTypeIdx: index("lower_type_idx").on(sql`LOWER(${table.type})`),
      lowerCityIdx: index("lower_city_idx").on(sql`LOWER(${table.city})`),
      lowerAreaIdx: index("lower_area_idx").on(sql`LOWER(${table.area})`),
      lowerNeighborhoodIdx: index("lower_neighborhood_idx").on(
        sql`LOWER(${table.neighborhood})`
      ),
      lowerPropertyTypeIdx: index("lower_property_type_idx").on(
        sql`LOWER(${table.propertyType})`
      ),
      activeListingNullIdx: index("active_listing_null_idx")
        .on(table.activeListingId)
        .where(sql`${table.activeListingId} IS NULL`),
      createdAtIdx: index("created_at_idx").on(table.createdAt),
      updatedAtIdx: index("updated_at_idx").on(table.updatedAt),
      updatedAtIdIdx: index("updated_at_id_idx").on(table.updatedAt, table.id),
      normalizedStreetNumberIdx: index("normalized_street_number_idx").on(
        sql`LOWER(TRIM(${table.streetNumber}))`
      ),
      normalizedZipIdx: index("normalized_zip_idx").on(
        sql`LOWER(TRIM(${table.zip}))`
      ),
      normalizedUnitNumberIdx: index("normalized_unit_number_idx").on(
        sql`LOWER(TRIM(${table.unitNumber}))`
      ),
      latitudeIdx: index("latitude_idx").on(table.latitude),
      longitudeIdx: index("longitude_idx").on(table.longitude),
      idCreatedAtIdx: index("listings_id_createdAt_idx").on(
        table.id,
        table.createdAt
      ),
    };
  }
);

export function lower(column: any) {
  return sql`lower(${column})`;
}
