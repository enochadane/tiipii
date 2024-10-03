'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

import { useInView } from 'react-intersection-observer';

import ImagePreview from '@/components/listings/details/ImagePreview';
import OverviewCard from '@components/listings/details/OverviewCard';
// import FacilitiesCard from '@components/listings/details/FacilitiesCard';
import NeighborhoodCard from '@components/listings/details/NeighborhoodCard';
import PriceTaxHistoryCard from '@components/listings/details/PriceTaxHistoryCard';
import SimilarHouses from '@components/listings/details/SimilarHouses';
import ContactCard from '@components/listings/details/ContactCard';
import ListingInfo from '@components/listings/details/ListingInfo';
import ShareAndFavorite from '@components/listings/details/ShareAndFavorite';
import Breadcrumb from '@components/listings/details/Breadcrumb';
import { IListing } from '@/types/listings';
import { dummyListings } from '../../../utils/placeholder-data';
import ImageDetails from './ImageDetails';

type ListingDetailsProps = {
  listing?: IListing;
};

const activeTabStyle = 'border-b-4 border-secondary font-semibold';
const inactiveTabStyle = 'text-gray-500';

const ListingDetails = ({ listing }: ListingDetailsProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('overview');

  const [overviewRef, inViewOverview] = useInView({
    threshold: 0.5,
  });

  const [neighborhoodRef, inViewNeighborhood] = useInView({
    threshold: 1,
  });

  const [priceAndTaxRef, inViewPriceAndTax] = useInView({
    threshold: 1,
  });

  const activeTabScroll = () => {
    if (inViewOverview) {
      return 'overview';
    } else if (inViewNeighborhood && !inViewOverview) {
      return 'neighborhood';
    } else if (inViewPriceAndTax && !inViewNeighborhood && !inViewOverview) {
      return 'price_and_tax_history';
    }
  };

  const isImageListView = searchParams.has('view');

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    const element = document.getElementById(tab.toLowerCase());
    if (element) {
      const yOffset = -150;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col items-center space-y-5">
      <div className="space-y-5 w-[90%] xl-2xl:w-3/4">
        <div className="flex flex-col md:flex-row space-y-5 md:space-y-0 justify-between md:items-center">
          <div className="flex items-center flex-wrap">
            <button
              className="flex items-center space-x-2"
              onClick={() => router.push('/for-sale')}
            >
              <div>
                <Image
                  src="/images/listing/details/left-arrow.png"
                  alt="left arrow"
                  width={32}
                  height={32}
                />
              </div>
              <p className="hidden md:flex text-lg">Back to Search</p>
            </button>

            <Breadcrumb
              breadcrumbData={{
                county: listing?.county,
                area: listing?.area,
                municipality: listing?.municipality,
                address: listing?.address,
              }}
            />
          </div>
          <ShareAndFavorite />
        </div>

        {isImageListView ? (
          <ImageDetails
            photos={listing?.photos}
            listingInfo={{
              address: listing?.address,
              county: listing?.county,
              municipality: listing?.municipality,
              bedrooms: listing?.bedrooms,
              additionalBedrooms: listing?.additionalBedrooms,
              bathrooms: listing?.bathrooms,
              squareFeet: listing?.squareFeet,
            }}
          />
        ) : (
          <ImagePreview photos={listing?.photos} />
        )}

        <div className="flex space-x-5">
          <div className="w-full lg:w-[70%] space-y-5">
            <ListingInfo
              listingInfo={{
                address: listing?.address,
                county: listing?.county,
                municipality: listing?.municipality,
                bedrooms: listing?.bedrooms,
                additionalBedrooms: listing?.additionalBedrooms,
                bathrooms: listing?.bathrooms,
                squareFeet: listing?.squareFeet,
                price: listing?.price,
                saleOrRent: listing?.saleOrRent,
                date: listing?.createdAt,
              }}
            />

            <div className="space-y-5">
              <div
                className="overflow-x-auto sticky top-20 bg-white pt-6"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex justify-around w-[640px] sm:w-auto text-base space-x-5">
                  <h3
                    onClick={() => {
                      handleTabClick('overview');
                    }}
                    className={`w-1/3 text-center cursor-pointer py-1 ${
                      activeTab === 'overview' &&
                      activeTabScroll() === 'overview'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Overview
                  </h3>
                  {/* <h3
                    onClick={() => {
                      handleTabClick('facilities');
                    }}
                    className={`w-1/4 text-center cursor-pointer py-1 ${
                      activeTab === 'facilities'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Facilities
                  </h3> */}
                  <h3
                    onClick={() => {
                      handleTabClick('neighborhood');
                    }}
                    className={`w-1/3 text-center cursor-pointer py-1 ${
                      activeTab === 'neighborhood' ||
                      activeTabScroll() === 'neighborhood'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Neighborhood
                  </h3>
                  <h3
                    onClick={() => {
                      handleTabClick('price_and_tax_history');
                    }}
                    className={`w-1/3 text-center cursor-pointer py-1 ${
                      activeTab === 'price_and_tax_history' ||
                      activeTabScroll() === 'price_and_tax_history'
                        ? activeTabStyle
                        : inactiveTabStyle
                    }`}
                  >
                    Price and Tax history
                  </h3>
                </div>
                <hr className="w-[640px] md:w-auto" />
              </div>

              <div>
                <div id="overview" ref={overviewRef}>
                  <h2 className="text-2xl font-semibold">Overview</h2>
                  <div>
                    <OverviewCard
                      overviewData={{
                        yearBuilt: listing?.yearBuilt,
                        style: listing?.style,
                        garage: listing?.garage,
                        additionalText: listing?.additionalText,
                      }}
                    />
                  </div>
                </div>

                {/* <div id="facilities">
                  <h2 className="text-2xl font-semibold">Facilities</h2>
                  <div>
                    <FacilitiesCard />
                  </div>
                </div> */}

                <div id="neighborhood" ref={neighborhoodRef}>
                  <h2 className="text-2xl font-semibold">Neighborhood</h2>
                  <div>
                    <NeighborhoodCard />
                  </div>
                </div>

                <div id="price_and_tax_history" ref={priceAndTaxRef}>
                  <h2 className="text-2xl font-semibold">
                    Price and Tax History
                  </h2>
                  <div
                    className="overflow-x-auto"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    <PriceTaxHistoryCard />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex justify-start w-[30%]">
            <div className="w-full">
              <ContactCard
                listingAddress={{
                  address: listing?.address,
                  county: listing?.county,
                  area: listing?.area,
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center px-10 xl:px-16 w-full">
        <SimilarHouses listings={dummyListings} />
      </div>
    </div>
  );
};

export default ListingDetails;
