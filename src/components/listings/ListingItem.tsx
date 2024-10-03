"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { IListingItemProps } from "@/types/listings";
import { formatPrice } from "@/utils/formatBudget";
import { formatAddress } from "@/utils/formatAddress";
import { calculateRelativeTime } from "@/utils/calculateRelativeTime";
import { constructUrl } from "@/utils/constructSeoUrl";

const ListingItem = ({ listing }: IListingItemProps) => {
  const [liked, setLiked] = useState(false);
  const [bucketURL, setBucketURL] = useState(null);

  useEffect(() => {
    async function fetchBucketName() {
      const response = await fetch("/api/get-bucket-name");
      const data = await response.json();
      setBucketURL(data.bucketName);
    }

    fetchBucketName();
  }, []);

  // const seoUrl = constructUrl({
  //   address: listing.address.toLowerCase(),
  //   city: listing.municipality.toLowerCase(),
  //   county: listing.county.toLowerCase(),
  //   suite: listing.suite,
  //   mlsNumber: listing.mlsNumber,
  // });

  return (
    <Link href="">
      <div className="bg-white rounded-lg shadow-md overflow-hidden mx-auto min-w-[280px] h-[467px] cursor-pointer">
        <div className="relative">
          <div
            className={`${
              liked ? "bg-rose-water" : "bg-black opacity-20"
            } absolute z-10 top-2.5 right-2.5 w-10 h-10 rounded-full`}
          ></div>
          <div
            className="absolute z-10 top-4 right-4 cursor-pointer w-7"
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
          >
            {liked ? (
              <Image
                src="/images/listing/favorite-red.png"
                alt="door icon"
                width={32}
                height={32}
                className="w-full h-auto"
              />
            ) : (
              <Image
                src="/images/listing/favorite.png"
                alt="door icon"
                width={32}
                height={32}
                className="w-full h-auto"
              />
            )}
          </div>
          {/* {true && (
            <div className="flex absolute top-4 left-4 bg-white px-2 py-1.5 space-x-1 rounded">
              <Image
                src="/images/listing/door.png"
                alt="door icon"
                width={20}
                height={20}
              />
              <p className="font-semibold text-sm text-secondary">Open House</p>
            </div>
          )} */}
          <div className="absolute z-10 font-semibold text-sm top-4 left-4 text-gray-500 bg-white px-2 py-1.5 rounded">
            {calculateRelativeTime(listing.createdAt)}
          </div>
          <div className="h-64 relative">
            {listing?.photos && listing.photos?.length > 0 && bucketURL ? (
              <Image
                src={`${bucketURL}/${listing?.photos[0]}`}
                alt="Listing Image"
                fill
                sizes="100vw"
                className="rounded-t-lg"
                style={{
                  objectFit: "cover",
                }}
              />
            ) : (
              <Image
                src="https://complego.com/jolli/images/listing-01.jpg"
                alt="Listing Image"
                fill
                sizes="100vw"
                className="rounded-t-lg"
                style={{
                  objectFit: "cover",
                }}
              />
            )}
          </div>
          {listing.photos && listing.photos.length > 0 && (
            <div className="flex justify-center absolute bottom-2 w-full">
              <div className="bg-black bg-opacity-30 px-3 py-1 rounded-full">
                <p className="font-semibold text-white opacity-100">
                  <span>1</span>
                  <span className="mx-1">of</span>
                  <span>{listing?.photos?.length}</span>
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 space-y-4 h-[207px] relative">
          <div className="space-y-2 px-4">
            <div className="flex items-center">
              <p className="text-2xl font-bold">
                {formatPrice(listing.listPrice)}
              </p>
              {listing.saleOrRent !== "Sale" && (
                <span className="text-base font-medium ml-1">/mo</span>
              )}
            </div>

            <div className="flex items-center justify-start space-x-2.5">
              <div className="flex space-x-2">
                <Image
                  src="/images/listing/bed.png"
                  alt="bed icon"
                  width={20}
                  height={20}
                />
                <span className="font-medium text-[16px]">
                  {`${listing.bedrooms} ${
                    listing.additionalBedrooms
                      ? `+ ${listing.additionalBedrooms} `
                      : ""
                  }`}
                  Bed
                </span>
              </div>
              <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
              <div className="flex space-x-2">
                <Image
                  src="/images/listing/shower.png"
                  alt="shower icon"
                  width={20}
                  height={20}
                />
                <span className="font-medium text-[16px]">
                  {listing.bathrooms} Bath
                </span>
              </div>
            </div>
          </div>

          <div className="px-4">
            <p className="text-base truncate">
              {formatAddress(
                listing.address,
                listing.municipality,
                listing.county
              )}
            </p>
          </div>

          <div className="px-4">
            <p className="text-xs text-gray-500 truncate">
              <span>
                MLS<sup>®</sup>
              </span>
              {` #: ${listing.mlsNumber}`}
            </p>
          </div>

          <div className="flex items-center justify-between w-full px-4 absolute bottom-4">
            <div>
              {listing.saleOrRent === "Sale" ? (
                <div className="flex space-x-2 items-center bg-soft-sky-blue py-1 px-2 rounded-md">
                  <div className="flex space-x-1">
                    <div>
                      <Image
                        src="/images/listing/$.png"
                        alt="USD icon"
                        width={16}
                        height={16}
                      />
                    </div>
                    <span className="text-secondary text-sm font-semibold">
                      For Sale
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex space-x-2 items-center bg-pastel-lime py-1 px-2 rounded-md">
                  <div className="flex space-x-1">
                    <div>
                      <Image
                        src="/images/listing/rent.png"
                        alt="rent icon"
                        width={16}
                        height={16}
                      />
                    </div>
                    <span className="text-verdant-green text-sm font-semibold">
                      For Rent
                    </span>
                  </div>
                </div>
              )}
            </div>
            {listing.squareFeet && (
              <div className="flex items-center space-x-2">
                <Image
                  src="/images/listing/resize-square.png"
                  alt="shower icon"
                  width={20}
                  height={20}
                />
                <span className="text-gray-500 text-[16px]">
                  {listing.squareFeet}ft<sup>2</sup>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListingItem;
