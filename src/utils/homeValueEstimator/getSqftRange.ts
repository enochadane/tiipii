export const getSqftRange = (userInputSqft: number) => {
  const minSqft = 1000;
  const maxSqft = 3500;
  const step = 500;

  if (userInputSqft < minSqft) {
    return { min: minSqft, max: minSqft + step - 1 };
  }

  if (userInputSqft > maxSqft) {
    return { min: maxSqft, max: maxSqft + step - 1 };
  }

  const lowerBound = Math.floor(userInputSqft / step) * step;
  const upperBound = lowerBound + step - 1;

  return { min: lowerBound, max: upperBound };
};
