'use client';

import React from 'react';
import Image from 'next/image';

const NeighborhoodCard = () => {
  return (
    <div className="py-5">
      {/* <div className="flex space-x-2 lg:space-x-5">
        <div className="border rounded-lg p-2 lg:p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/headphone.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-sm lg:text-base text-gray-600">Noice Level</p>
            <p className="text-base lg:text-lg font-medium">Low</p>
          </div>
        </div>
        <div className="border rounded-lg p-2 lg:p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/shoe.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-sm lg:text-base text-gray-600">Sidewalks</p>
            <p className="text-base lg:text-lg font-medium">Good</p>
          </div>
        </div>
        <div className="border rounded-lg p-2 lg:p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/pet.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-sm lg:text-base text-gray-600">Pets Friendly</p>
            <p className="text-base lg:text-lg font-medium">Yes</p>
          </div>
        </div>
      </div> */}

      <div className="">
        <Image
          src="/images/map.png"
          alt="map image"
          width={600}
          height={300}
          className="w-full h-auto rounded-lg"
        />
      </div>
    </div>
  );
};

export default NeighborhoodCard;
