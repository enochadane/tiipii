'use client';

import React from 'react';
import Image from 'next/image';

import { formatAddress } from '@/utils/formatAddress';
import { formatPrice } from '@/utils/formatBudget';
import { calculateRelativeTime } from '@/utils/calculateRelativeTime';

type ListingInfoProps = {
  listingInfo: {
    address?: string;
    county?: string;
    municipality?: string;
    bedrooms?: number;
    additionalBedrooms?: number;
    bathrooms?: number;
    squareFeet?: string;
    price?: number;
    saleOrRent?: string;
    date?: string;
  };
};

const ListingInfo = ({ listingInfo }: ListingInfoProps) => {
  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center w-full">
        <div className="space-y-4">
          <div className="flex space-x-4">
            {listingInfo.saleOrRent === 'Sale' ? (
              <div className="flex space-x-2 items-center bg-soft-sky-blue py-1 px-2 rounded-md">
                <Image
                  src="/images/listing/$.png"
                  alt="shower icon"
                  width={16}
                  height={16}
                />
                <p className="text-secondary text-sm font-semibold">For Sale</p>
              </div>
            ) : (
              <div className="flex space-x-2 items-center bg-pastel-lime py-1 px-2 rounded-md">
                <div className="flex space-x-1">
                  <div>
                    <Image
                      src="/images/listing/rent.png"
                      alt="rent icon"
                      width={20}
                      height={20}
                    />
                  </div>
                  <span className="text-verdant-green text-sm font-semibold">
                    For Rent
                  </span>
                </div>
              </div>
            )}
            {/* <div className="flex bg-frost-blue px-2 py-1 space-x-1 rounded">
              <Image
                src="/images/listing/door.png"
                alt="door icon"
                width={20}
                height={20}
              />
              <p className="font-semibold text-sm text-secondary">Open House</p>
            </div> */}
          </div>

          <div>
            <p className="text-2xl font-semibold">{listingInfo.address}</p>
            <p className="text-lg">
              {formatAddress(listingInfo.municipality, listingInfo.county)}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-3xl font-bold hidden lg:flex">
            {formatPrice(listingInfo.price)}
          </p>
          {listingInfo.saleOrRent !== 'Sale' && listingInfo.price && (
            <span className="text-xl font-medium hidden lg:flex">/mo</span>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-start space-x-2 sm:space-x-5">
            {listingInfo.bedrooms && (
              <div className="flex space-x-2">
                <div className="h-5 w-5 relative">
                  <Image
                    src="/images/listing/bed.png"
                    alt="bed icon"
                    fill
                    sizes="100vw"
                    className="rounded-lg"
                    style={{
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <span className="font-medium text-[16px]">
                  {`${listingInfo.bedrooms} ${
                    listingInfo.additionalBedrooms
                      ? `+ ${listingInfo.additionalBedrooms} `
                      : ''
                  }`}
                  Bed
                </span>
              </div>
            )}

            {listingInfo.bathrooms && (
              <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
            )}

            {listingInfo.bathrooms && (
              <div className="flex space-x-2">
                <div className="h-5 w-5 relative">
                  <Image
                    src="/images/listing/shower.png"
                    alt="shower icon"
                    fill
                    sizes="100vw"
                    className="rounded-lg"
                    style={{
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <span className="font-medium text-[16px]">
                  {listingInfo.bathrooms} Bath
                </span>
              </div>
            )}

            {listingInfo.squareFeet && (
              <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
            )}

            {listingInfo.squareFeet && (
              <div className="flex items-center space-x-2">
                <div className="h-5 w-5 relative">
                  <Image
                    src="/images/listing/details/resize-square-black.png"
                    alt="shower icon"
                    fill
                    sizes="100vw"
                    className="rounded-lg"
                    style={{
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <span className="text-[16px]">
                  {listingInfo.squareFeet}
                  <sup>2</sup>
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex lg:flex-col justify-between items-end space-y-1">
          <p className="hidden lg:flex text-gray-500">
            {calculateRelativeTime(listingInfo.date as string)}
          </p>

          <div className="flex flex-col">
            <p className="text-3xl font-bold lg:hidden">
              {formatPrice(listingInfo.price)}
            </p>
            {listingInfo.saleOrRent !== 'Sale' && listingInfo.price && (
              <span className="text-sm font-medium lg:hidden">/mo</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingInfo;
