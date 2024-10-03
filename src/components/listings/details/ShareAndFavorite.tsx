'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import { useAuthContext } from '@/context/AuthContext';

const ShareAndFavorite = () => {
  const { setShowAuthPopup, setTriggeredByFeature, userIsLoggedIn } =
    useAuthContext();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [liked, setLiked] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div>
      <div className="flex space-x-2">
        <div className="relative" ref={dropdownRef}>
          <button
            className="flex items-center space-x-2 border px-5 py-2 rounded-full"
            onClick={() => setOpenDropdown(!openDropdown)}
          >
            <Image
              src="/images/listing/details/share.png"
              alt="shower icon"
              width={24}
              height={24}
            />
            <p className="text-lg hidden lg-xl:flex">Share</p>
          </button>
          {openDropdown && (
            <div className="flex z-10 origin-top-right absolute left-0 mt-2 container border rounded-md shadow-xl bg-white w-56">
              <div className="w-full">
                <div
                  className="flex space-x-2 p-4 cursor-pointer"
                  onClick={() => setOpenDropdown(false)}
                >
                  <Image
                    src="/images/listing/details/copy.png"
                    alt="copy icon"
                    width={24}
                    height={24}
                  />
                  <p className="text-base font-medium">Copy Link</p>
                </div>
                <div className="flex space-x-2 p-4 border-t cursor-pointer">
                  <Image
                    src="/images/listing/details/email.png"
                    alt="email icon"
                    width={24}
                    height={24}
                  />
                  <p className="text-base font-medium">Share on Email</p>
                </div>
                <div className="flex space-x-2 p-4 border-t cursor-pointer">
                  <Image
                    src="/images/listing/details/twitter.png"
                    alt="twitter icon"
                    width={24}
                    height={24}
                  />
                  <p className="text-base font-medium">Share on Twitter</p>
                </div>
                <div className="flex space-x-2 p-4 border-t cursor-pointer">
                  <Image
                    src="/images/listing/details/facebook.png"
                    alt="facebook icon"
                    width={24}
                    height={24}
                  />
                  <p className="text-base font-medium">Share on Facebook</p>
                </div>
              </div>
            </div>
          )}
        </div>
        <button
          className="hidden lg-xl:flex items-center space-x-2 border px-5 py-1 rounded-full"
          onClick={() => {
            userIsLoggedIn
              ? setLiked(!liked)
              : (setShowAuthPopup(true), setTriggeredByFeature(true));
          }}
        >
          {liked ? (
            <div className="w-8 h-8 relative">
              <Image
                src="/images/listing/favorite-red.png"
                alt="favorite red icon"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'scale-down',
                }}
              />
            </div>
          ) : (
            <div className="w-8 h-8 relative">
              <Image
                src="/images/listing/details/favorite-red-outline.png"
                alt="favorite red outline icon"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'scale-down',
                }}
              />
            </div>
          )}
          <p className={`text-lg ${liked ? 'text-primary-red' : ''}`}>
            Add to Favorites
          </p>
        </button>
        <button
          className="flex justify-center items-center space-x-2 border w-10 h-10 rounded-full lg-xl:hidden"
          onClick={() => {
            userIsLoggedIn ? setLiked(!liked) : setShowAuthPopup(true);
          }}
        >
          {liked ? (
            <div className="w-8 h-8 relative">
              <Image
                src="/images/listing/favorite-red.png"
                alt="favorite red icon"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'scale-down',
                }}
              />
            </div>
          ) : (
            <div className="h-8 w-8 relative">
              <Image
                src="/images/listing/details/favorite-outline.png"
                alt="favorite outline icon"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'scale-down',
                }}
              />
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default ShareAndFavorite;
