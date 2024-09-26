export const getSqftRange = (userInputSqft: number) => {
  const minSqft = 1000;
  const maxSqft = 3500;
  const step = 500;

  if (userInputSqft < minSqft) {
    return { min: minSqft, max: minSqft + step };
  }

  if (userInputSqft > maxSqft) {
    return { min: maxSqft, max: maxSqft + step };
  }

  const lowerBound = Math.floor(userInputSqft / step) * step;
  const upperBound = lowerBound + step;

  return { min: lowerBound, max: upperBound };
};
