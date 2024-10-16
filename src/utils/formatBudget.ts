export const formatBudget = (budget: string) => {
  const numericBudget = Number(budget.replace(/[^0-9.-]+/g, ''));

  if (numericBudget >= 1000000) {
    const formattedBudget = (numericBudget / 1000000).toFixed(1);
    return `$${formattedBudget}M`;
  } else if (numericBudget >= 1000) {
    const formattedBudget = numericBudget / 1000;
    return `$${formattedBudget}K`;
  }

  return budget === 'Any' ? 'Any' : `$${numericBudget}`;
};

export const formatPrice = (price?: number | string) => {
  price = Number(price);

  if (isNaN(price)) {
    return '$$';
  }

  let formattedPrice = price.toFixed().replace(/\d(?=(\d{3})+$)/g, '$&,');
  formattedPrice = '$' + formattedPrice;

  return formattedPrice;
};

export const formatNumberWithCommas = (number: number) => {
  return number?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
