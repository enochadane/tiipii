'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';

import PrimaryButton from '@components/common/PrimaryButton';
import { formatAddress } from '@/utils/formatAddress';

type ContactCardProps = {
  listingAddress: {
    address?: string;
    county?: string;
    area?: string;
  };
  onClose?: () => void;
};

const ContactCard = ({ listingAddress, onClose }: ContactCardProps) => {
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (!event.target.closest('.contact-card')) {
        onClose ? onClose() : {};
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const formattedAddress = formatAddress(
    listingAddress.address,
    listingAddress.area,
    listingAddress.county
  );

  useEffect(() => {}, [listingAddress]);

  return (
    <div className="w-full bg-white px-5 py-5 shadow-lg border rounded-xl sticky top-24 contact-card">
      <div>
        <p className="text-lg font-semibold">More about this property</p>
        <p className="text-sm text-gray-500">
          Do you want to have a schedule tour or want to know more about this
          property
        </p>
      </div>
      <div className="space-y-4 py-5">
        <div className="flex space-x-4">
          <div className="h-12 w-12 relative">
            <Image
              src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
              alt="Agent Profile"
              fill
              sizes="100vw"
              className="rounded-full"
              style={{
                objectFit: 'contain',
              }}
            />
          </div>
          <div>
            <div>
              <p>Zaire Franci</p>
            </div>
            <div className="h-7 relative">
              <Image
                src="/images/contact-agent.png"
                alt="Agency Profile"
                fill
                sizes="100vw"
                className="w-auto"
                style={{
                  objectFit: 'contain',
                }}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-start space-x-2 rounded-full bg-misty-gray px-4 py-2 focus:outline-none">
          <Image
            src="/images/icons/profile.png"
            alt="shower icon"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Enter full name"
            className="bg-transparent focus:outline-none w-48 md:w-64"
          />
        </div>
        <div className="flex items-center justify-start space-x-2 rounded-full bg-misty-gray px-4 py-2 focus:outline-none">
          <Image
            src="/images/listing/email.png"
            alt="shower icon"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Enter email address"
            className="bg-transparent focus:outline-none w-48 md:w-64"
          />
        </div>
        <div className="flex items-center justify-start space-x-2 rounded-full bg-misty-gray px-4 py-2 focus:outline-none">
          <Image
            src="/images/listing/details/phone.png"
            alt="shower icon"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Enter phone number"
            className="bg-transparent focus:outline-none w-48 md:w-64"
          />
        </div>

        <div className="flex items-start justify-start space-x-2 rounded-2xl bg-misty-gray px-4 py-2 h-28 focus:outline-none">
          {formattedAddress && (
            <textarea
              defaultValue={`I would like more information regarding a property at ${formattedAddress}`}
              className="bg-transparent focus:outline-none w-full h-24"
            />
          )}
        </div>
      </div>
      <div className="">
        <PrimaryButton
          label="Send Request"
          onClick={() => (onClose ? onClose() : {})}
          className="w-full py-3 text-white font-semibold"
        />
      </div>
    </div>
  );
};

export default ContactCard;
