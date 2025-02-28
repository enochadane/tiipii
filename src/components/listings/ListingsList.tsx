import React from "react";
import ListingItem from "@components/listings/ListingItem";
import { useListingsContext } from "@/context/ListingsContext";
import { PropagateLoader } from "react-spinners";

const ListingsList = () => {
  const { listings, loading } = useListingsContext();

  return (
    <div className="w-full flex justify-center px-5 md:px-10 xl:px-16">
      {loading ? (
        <div className="flex justify-center items-center w-full h-full">
          <PropagateLoader color="#3c68d6" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl-2xl:grid-cols-4 gap-x-4 gap-y-6 w-full">
          {listings?.map((listing) => (
            <ListingItem key={listing.mlsNumber} listing={listing} liked={false} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingsList;
