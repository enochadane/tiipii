/* eslint-disable @typescript-eslint/no-explicit-any */

export const calculateAverageLotSize = (homes: any) => {
  const lotSizes = homes
    .filter((home: any) => home.lot.depth && home.lot.width)
    .map((home: any) => {
      const depth = parseFloat(home.lot.depth);
      const width = parseFloat(home.lot.width);

      return depth * width;
    });

  if (lotSizes.length === 0) {
    console.warn("No valid lot sizes available");
    return 0;
  }

  const totalLotSize = lotSizes.reduce(
    (sum: number, size: number) => sum + size,
    0
  );
  const averageLotSize = totalLotSize / lotSizes.length;

  return averageLotSize;
};

export const getLotSizeAdjustment = (
  homeLotSize: number,
  avgLotSize: number
) => {
  if (avgLotSize === 0) {
    console.warn("Average lot size is zero, adjustment is set to default");
    return 1;
  }

  return homeLotSize / avgLotSize;
};
