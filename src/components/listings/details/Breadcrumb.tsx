import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { useListingsContext } from '@/context/ListingsContext';

type BreadcrumbProps = {
  breadcrumbData: {
    county?: string;
    area?: string;
    municipality?: string;
    address?: string;
  };
};

const Breadcrumb = ({ breadcrumbData }: BreadcrumbProps) => {
  const router = useRouter();
  const { setSearchQuery } = useListingsContext();

  const handleBreadcrumbSearch = (searchBy: string, searchText?: string) => {
    setSearchQuery({
      [searchBy]: searchText,
    });
    router.push('/for-sale');
  };

  return (
    <div className="flex">
      <div className="flex text-lg">
        {breadcrumbData?.county && (
          <div className="flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto hidden md:flex"
              />
            </div>
            <button
              className="uppercase"
              onClick={() =>
                handleBreadcrumbSearch('county', breadcrumbData.county)
              }
            >
              {breadcrumbData.county.slice(0, 2)}
            </button>
          </div>
        )}
        {breadcrumbData?.area && (
          <div className="flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <button
              onClick={() =>
                handleBreadcrumbSearch('area', breadcrumbData.area)
              }
            >
              {breadcrumbData.area}
            </button>
          </div>
        )}
        {breadcrumbData?.municipality && (
          <div className="flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <button
              onClick={() =>
                handleBreadcrumbSearch(
                  'municipality',
                  breadcrumbData.municipality
                )
              }
            >
              {breadcrumbData.municipality}
            </button>
          </div>
        )}
        {breadcrumbData?.address && (
          <div className="hidden md-lg:flex">
            <div className="flex items-center">
              <Image
                src="/images/listing/details/breadcrumb_arrow.png"
                alt="left arrow"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <button
              className="font-bold"
              onClick={() =>
                handleBreadcrumbSearch('addr', breadcrumbData.address)
              }
            >
              {breadcrumbData.address}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Breadcrumb;
