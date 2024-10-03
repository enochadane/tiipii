import React from 'react';
import Image from 'next/image';

type OverviewCardProps = {
  overviewData: {
    yearBuilt?: string;
    style?: string;
    garage?: number;
    additionalText?: string;
  };
};

const OverviewCard = ({ overviewData }: OverviewCardProps) => {
  return (
    <div className="py-5">
      <div className="flex space-x-2 lg:space-x-5">
        <div className="border rounded-lg p-2 lg:p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/built_year.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-sm lg:text-base text-gray-600">Age</p>
            <p className="text-base lg:text-lg font-medium">
              {overviewData.yearBuilt
                ? `${overviewData.yearBuilt} years old`
                : 'Not provided'}
            </p>
          </div>
        </div>
        <div className="border rounded-lg p-2 lg:p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/house.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-sm lg:text-base text-gray-600">Style</p>
            <p className="text-base lg:text-lg font-medium">
              {overviewData.style}
            </p>
          </div>
        </div>
        <div className="border rounded-lg p-2 lg:p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/car.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-sm lg:text-base text-gray-600">Garage</p>
            <p className="text-base lg:text-lg font-medium">
              {overviewData.garage ? `${overviewData.garage}` : 'N/A'}
            </p>
          </div>
        </div>
        {/* <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/pet.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Pets Friendly</p>
            <p className="text-xl font-medium">Yes</p>
          </div>
        </div> */}
      </div>
      <div className="space-y-5 py-5">
        <p>{overviewData.additionalText}</p>
      </div>
    </div>
  );
};

export default OverviewCard;
