/* eslint-disable quotes */
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import PrimaryButton from '@components/common/PrimaryButton';
import { useListingsContext } from '@/context/ListingsContext';
import { constructSearchQuery } from '@/utils/constructSearchQuery';

const Banner = () => {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState("I'm buying");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    setDropdownOpen(false);
  };

  const [searchText, setSearchText] = useState('');
  const { searchQuery, setSearchQuery } = useListingsContext();

  const handleSearchTextChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const handleListingsSearch = () => {
    setSearchQuery({
      city: searchText,
    });
    router.push('/for-sale');
  };

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      handleListingsSearch();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative h-[497px] overflow-x-hidden">
      <Image
        src="/images/place-holders/profile-3-bg.png"
        alt="Listing Image"
        fill
        className="absolute inset-0 -z-10 object-cover object-left"
      />
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent opacity-50" />
      </div>
      <div className="flex flex-col justify-center space-y-10 px-8 lg:pl-28 h-full">
        <h1 className="text-white text-[32px] lg:text-[56px] font-bold lg:w-8/12 xl-2xl:w-1/2 leading-[40px] lg:leading-[60px]">
          Find your home sweet, happy home today
        </h1>
        <div className="flex flex-col lg:flex-row space-y-5 lg:space-y-0 lg:space-x-3">
          <div className="relative inline-block" ref={dropdownRef}>
            <button
              className="flex items-center space-x-5 bg-misty-gray px-5 py-3 rounded-full"
              onClick={toggleDropdown}
            >
              <img
                src="/images/icons/home-search.png"
                alt="home-search icon"
                width={24}
                height={24}
              />
              <p className="text-base font-medium">{selectedOption}</p>
              <img
                src="/images/icons/down-arrow.png"
                alt="down-arrow icon"
                width={24}
                height={24}
              />
            </button>
            {dropdownOpen && (
              <div className="absolute lg:right-5 z-10 mt-2 bg-misty-gray rounded-md shadow-lg">
                <div
                  className="py-1"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="options-menu"
                >
                  <button
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-right"
                    onClick={() => handleOptionSelect(`I'm buying`)}
                  >
                    {`I'm buying`}
                  </button>
                  <button
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-right"
                    onClick={() => handleOptionSelect("I'm renting")}
                  >
                    {`I'm renting`}
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center justify-start space-x-5 lg:w-1/3 rounded-full bg-misty-gray px-5 py-3 focus:outline-none">
            <img
              src="/images/icons/pin-location.png"
              alt="pin-location icon"
              width={24}
              height={24}
            />
            <input
              type="text"
              placeholder="Where do you want to live?"
              className="bg-transparent focus:outline-none w-full font-medium text-base"
              defaultValue={constructSearchQuery(searchQuery)}
              onKeyDown={handleKeyDown}
              onChange={handleSearchTextChange}
            />
          </div>

          <div className="self-end">
            <PrimaryButton
              label="Search"
              className="text-white text-base font-semibold rounded-full py-3"
              onClick={handleListingsSearch}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
