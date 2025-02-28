async function fetchAllListings() {
  const baseUrl = "http://localhost:3000/api/listings";
  let cursor = null;
  let totalListings = 0;
  let hasMore = true;
  let requestCount = 0;

  while (hasMore) {
    requestCount++;
    const url = new URL(baseUrl);
    url.searchParams.append("pageSize", "100");
    url.searchParams.append("status", "A");
    if (cursor) {
      url.searchParams.append("cursor", cursor);
    }

    console.log(`\nRequest #${requestCount}`);
    console.log("URL:", url.toString());

    try {
      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const { meta, listings } = data;

      console.log(`Fetched ${listings.length} listings`);
      console.log("Has more:", meta.hasMore);
      console.log("Next cursor:", meta.nextCursor);

      totalListings += listings.length;
      cursor = meta.nextCursor;
      hasMore = meta.hasMore;

      if (listings.length > 0) {
        console.log("First listing updatedAt:", listings[0].updatedAt);
        console.log(
          "Last listing updatedAt:",
          listings[listings.length - 1].updatedAt
        );
      }
    } catch (error) {
      console.error("Error fetching listings:", error);
      break;
    }
  }

  console.log("\n=== Final Summary ===");
  console.log("Total requests made:", requestCount);
  console.log("Total listings fetched:", totalListings);
}

fetchAllListings().catch(console.error);
