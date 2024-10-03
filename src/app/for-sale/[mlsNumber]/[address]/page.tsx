'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import ListingDetails from '@/components/listings/details/ListingDetails';
import { IListing } from '@/types/listings';
import { mapListingData } from '@/utils/mapListingData';
import { constructUrl } from '@/utils/constructSeoUrl';
import PrimaryButton from '@/components/common/PrimaryButton';
import ContactCard from '@/components/listings/details/ContactCard';

type ListingDetailsPageProps = {
  params: {
    mlsNumber: string;
  };
};

const ListingDetailsPage = ({ params }: ListingDetailsPageProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mlsNumber = params.mlsNumber;
  const [listing, setListing] = useState<IListing>();
  const [isHidden, setIsHidden] = useState(false);
  const [showContactCard, setShowContactCard] = useState(false);
  const isImageListView = searchParams.has('view');

  useEffect(() => {
    if (listing) {
      const seoUrl = constructUrl({
        address: listing?.address.toLowerCase(),
        city: listing?.municipality.toLowerCase(),
        county: listing?.county.toLowerCase(),
        suite: listing.suite,
        mlsNumber: listing?.mlsNumber,
      });
      if (isImageListView) {
        router.push(`${seoUrl}?view=imagelist`);
      }
    }
  }, [isImageListView, listing, router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/listing/${mlsNumber}`);
        const data = await response.json();

        setListing(mapListingData(data.listing));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [mlsNumber]);

  useEffect(() => {
    let prevScrollPos = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const shouldHide = currentScrollPos > prevScrollPos;

      setIsHidden(shouldHide);
      prevScrollPos = currentScrollPos;
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleCloseContactCardPopup = () => {
    setShowContactCard(false);
  };

  return (
    <div className="flex flex-col py-20 mt-10">
      <ListingDetails listing={listing} />
      {showContactCard && (
        <div className="fixed inset-0 flex items-center justify-center px-8 bg-gray-900 bg-opacity-50 z-50">
          <ContactCard
            listingAddress={{
              address: listing?.address,
              county: listing?.county,
              area: listing?.area,
            }}
            onClose={handleCloseContactCardPopup}
          />
        </div>
      )}
      <div
        className={`border-t fixed bottom-0 w-full bg-white px-5 md:px-10 pb-5 pt-4 z-20 lg:hidden ${
          isHidden ? 'hidden' : ''
        }`}
      >
        <div className="w-full">
          <PrimaryButton
            label="More about property"
            onClick={() => setShowContactCard(true)}
            className="text-white py-2.5 w-full font-semibold"
          />
        </div>
      </div>
    </div>
  );
};

export default ListingDetailsPage;
