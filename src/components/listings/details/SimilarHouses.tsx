import React from 'react';

import ListingItem from '../ListingItem';
import { IListingsListProps } from '@/types/listings';

const SimilarHouses = ({ listings }: IListingsListProps) => {
  return (
    <div className="pt-10 space-y-8 w-full">
      <div className="flex justify-between items-center space-x-5">
        <div>
          <h1 className="text-lg xs-sm:text-2xl lg:text-4xl font-bold">
            Similar Homes
          </h1>
          <p className="text-gray-600 text-xs xs-sm:text-sm lg:text-lg">
            We found similar homes for you
          </p>
        </div>
        <div>
          <button className="text-secondary font-semibold text-sm lg:text-base bg-soft-sky-blue w-24 py-2 rounded-full">
            See All
          </button>
        </div>
      </div>
      <div className="w-full flex justify-center lg:justify-start">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl-2xl:grid-cols-4 gap-x-4 gap-y-6 w-full">
          {listings?.map((listing) => (
            <ListingItem key={listing.uuid} listing={listing} liked={false} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimilarHouses;
