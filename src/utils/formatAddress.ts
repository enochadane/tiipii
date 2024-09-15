export const formatAddress = (
  address?: string,
  municipality?: string,
  county?: string
) => {
  let formattedAddress = '';

  if (address) {
    formattedAddress += address;
  }

  if (municipality) {
    if (formattedAddress) {
      formattedAddress += ', ';
    }
    formattedAddress += municipality;
  }

  if (county) {
    if (formattedAddress) {
      formattedAddress += ', ';
    }
    formattedAddress += county.slice(0, 2).toUpperCase();
  }

  return formattedAddress;
};
