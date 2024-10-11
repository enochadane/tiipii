import { IAddress } from "@/types/listings";

export const formatAddress = (
  address?: string,
  municipality?: string,
  county?: string
) => {
  let formattedAddress = "";

  if (address) {
    formattedAddress += address;
  }

  if (municipality) {
    if (formattedAddress) {
      formattedAddress += ", ";
    }
    formattedAddress += municipality;
  }

  if (county) {
    if (formattedAddress) {
      formattedAddress += ", ";
    }
    formattedAddress += county.slice(0, 2).toUpperCase();
  }

  return formattedAddress;
};

export const formatShortAddress = (address: IAddress) => {
  const { streetNumber, streetName, streetSuffix, city, state, zip } = address;

  let fullAddress = `${streetNumber} ${streetName}`;
  if (streetSuffix) fullAddress += ` ${streetSuffix}`;

  fullAddress += `, ${city}, ${state} ${zip}`;

  return fullAddress;
};
