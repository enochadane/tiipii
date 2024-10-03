'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';

type ImagePreviewProps = {
  photos?: string[];
};

const ImagePreview = ({ photos }: ImagePreviewProps) => {
  const router = useRouter();
  const pathName = usePathname();
  const [bucketURL, setBucketURL] = useState(null);

  useEffect(() => {
    async function fetchBucketName() {
      const response = await fetch('/api/get-bucket-name');
      const data = await response.json();
      setBucketURL(data.bucketName);
    }

    fetchBucketName();
  }, []);

  const handleOpenImageViewer = () => {
    router.push(`${pathName}?view=imagelist`);
  };

  return (
    <div className="flex flex-col lg:flex-row items-start lg:space-x-5">
      <button
        className="w-full lg:w-[70%] h-[242px] sm:h-[537px] relative"
        onClick={handleOpenImageViewer}
      >
        {photos && photos.length > 0 && bucketURL && (
          <Image
            src={`${bucketURL}/${photos[0]}`}
            alt="house image 1"
            fill
            sizes="100vw"
            className="rounded-xl"
            style={{
              objectFit: 'cover',
            }}
          />
        )}
      </button>

      <div className="flex lg:flex-col space-y-3 w-full lg:w-[30%]">
        <button
          className="hidden lg:flex h-[243px] relative"
          onClick={handleOpenImageViewer}
        >
          {photos && photos.length > 1 && bucketURL && (
            <Image
              src={`${bucketURL}/${photos[1]}`}
              alt="house image 2"
              fill
              sizes="100vw"
              className="rounded-lg"
              style={{
                objectFit: 'cover',
              }}
            />
          )}
        </button>

        <div className="hidden lg:flex space-x-3">
          <button
            className="w-1/2 h-[135px] relative"
            onClick={handleOpenImageViewer}
          >
            {photos && photos.length > 2 && bucketURL && (
              <Image
                src={`${bucketURL}/${photos[2]}`}
                alt="house image 3"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'cover',
                }}
              />
            )}
          </button>
          <button
            className="w-1/2 h-[135px] relative"
            onClick={handleOpenImageViewer}
          >
            {photos && photos.length > 3 && bucketURL && (
              <Image
                src={`${bucketURL}/${photos[3]}`}
                alt="house image 4"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'cover',
                }}
              />
            )}
          </button>
        </div>

        <div className="hidden lg:flex space-x-3">
          <button
            className="w-1/2 h-[135px] relative"
            onClick={handleOpenImageViewer}
          >
            {photos && photos.length > 4 && bucketURL && (
              <Image
                src={`${bucketURL}/${photos[4]}`}
                alt="house image 5"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'cover',
                }}
              />
            )}
          </button>
          {photos && photos.length > 5 && bucketURL && (
            <button
              className="flex justify-center items-center relative w-1/2 h-[135px]"
              onClick={handleOpenImageViewer}
            >
              <Image
                src={`${bucketURL}/${photos[5]}`}
                alt="house image 6"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'cover',
                }}
              />
              <div className="flex flex-col items-center w-full absolute z-10">
                <Image
                  src="/images/listing/details/image.png"
                  alt="image icon"
                  width={36}
                  height={36}
                />
                <span className="text-white font-medium text-base">
                  +{photos?.length - 5} Photos
                </span>
              </div>
              <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 rounded-lg"></div>
            </button>
          )}
        </div>

        <div className="flex lg:hidden justify-between space-x-3 w-full">
          {bucketURL &&
            photos &&
            photos.slice(2, 5).map((photo, index) => (
              <button
                key={index}
                className="w-1/4 h-[76px] sm:h-[135px] relative"
                onClick={handleOpenImageViewer}
              >
                <Image
                  src={`${bucketURL}/${photo}`}
                  alt={`image-${index + 3}`}
                  fill
                  sizes="100vw"
                  className="rounded-lg"
                  style={{
                    objectFit: 'cover',
                  }}
                />
              </button>
            ))}

          {photos && photos.length > 5 && bucketURL && (
            <button
              className="flex justify-center items-center relative w-1/4 h-[76px] sm:h-[135px]"
              onClick={handleOpenImageViewer}
            >
              <Image
                src={`${bucketURL}/${photos[5]}`}
                alt="house image 5"
                fill
                sizes="100vw"
                className="rounded-lg"
                style={{
                  objectFit: 'cover',
                }}
              />
              <div className="flex flex-col items-center w-full absolute z-10">
                <Image
                  src="/images/listing/details/image.png"
                  alt="image icon"
                  width={36}
                  height={36}
                />
                <span className="text-white font-medium text-xs lg:text-base">
                  +{photos?.length - 5} Photos
                </span>
              </div>
              <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 rounded-lg"></div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
