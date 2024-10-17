import React from "react";
import { useListingsContext } from "@/context/ListingsContext";
import Papa from "papaparse";

const ExportCSVButton = () => {
  const { listings, filters } = useListingsContext();

  const handleExportCSV = () => {
    const today = new Date();
    const past45Days = new Date(today);
    past45Days.setDate(today.getDate() - 45);
    try {
      const filtersHeader = [
        { Filter: "Page", Value: filters.page || "1" },
        { Filter: "Results Per Page", Value: filters.resultsPerPage || "96" },
        { Filter: "City", Value: filters.city || "All" },
        { Filter: "Min Bedrooms", Value: filters.minBedrooms || 0 },
        { Filter: "Min List Price", Value: filters.minListPrice || 1 },
        { Filter: "Max List Price", Value: filters.maxListPrice || 100000000 },
        {
          Filter: "Min List Date",
          Value: filters.filterLast45Days
            ? past45Days.toISOString().split("T")[0]
            : undefined,
        },
        { Filter: "Property Type", Value: filters.propertyType || "All" },
        {
          Filter: "Status",
          Value: filters.status ? filters.status.join(", ") : "All",
        },
        {
          Filter: "Last Status",
          Value: filters.lastStatus ? filters.lastStatus.join(", ") : "All",
        },
        {
          Filter: "Type",
          Value: filters.type ? filters.type.join(", ") : "All",
        },
      ];

      const listingData = listings.map((listing) => ({
        "MLS Number": listing.mlsNumber,
        Status: listing.status,
        "Last Status": listing.lastStatus,
        Type: listing.type,
        "List Price": listing.listPrice,
        "Sold Price": listing.soldPrice,
        "Sold Date": listing.soldDate,
        Bedrooms: listing.details.numBedrooms,
        "Additional Bedrooms": listing.details.numBedroomsPlus,
        Bathrooms: listing.details.numBathrooms,
        "Additional Bathrooms": listing.details.numBathroomsPlus,
        "Square Feet": listing.details.sqft,
        "Street Address": `${listing.address.streetNumber} ${listing.address.streetName} ${listing.address.streetSuffix}`,
        City: listing.address.city,
        State: listing.address.state,
        Zip: listing.address.zip,
        Country: listing.address.country,
      }));

      const filtersCsv = Papa.unparse(filtersHeader);
      const listingsCsv = Papa.unparse(listingData);

      const combinedCsv = `${filtersCsv}\n\n${listingsCsv}`;

      const blob = new Blob([combinedCsv], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `filtered_listings_${filters.city || "all"}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      console.error("Error exporting CSV:", error);
    }
  };

  return (
    <button
      onClick={handleExportCSV}
      className="flex justify-center bg-black px-5 rounded-3xl text-white py-2 font-semibold"
    >
      Export Listings to CSV
    </button>
  );
};

export default ExportCSVButton;
