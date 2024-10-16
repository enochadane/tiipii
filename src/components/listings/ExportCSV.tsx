import React from "react";
import { useListingsContext } from "@/context/ListingsContext";
import Papa from "papaparse";

const ExportCSVButton = () => {
  const { listings, filters } = useListingsContext();

  const handleExportCSV = () => {
    try {
      // Prepare filters for CSV
      const filtersHeader = [
        { Filter: "City", Value: filters.city || "All" },
        { Filter: "Min Bedrooms", Value: filters.minBedrooms || 0 },
        { Filter: "Max Bedrooms", Value: filters.maxBedrooms || "Unlimited" },
        { Filter: "Min Bedrooms Plus", Value: filters.minBedroomsPlus || 0 },
        {
          Filter: "Max Bedrooms Plus",
          Value: filters.maxBedroomsPlus || "Unlimited",
        },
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

      // Convert filters and listings to CSV
      const filtersCsv = Papa.unparse(filtersHeader);
      const listingsCsv = Papa.unparse(listingData);

      // Combine filters and listings into one CSV string
      const combinedCsv = `${filtersCsv}\n\n${listingsCsv}`;

      // Create a Blob and trigger download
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
