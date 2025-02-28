export const getSixMonthsAgo = (timestamp?: string) => {
  const currentDate = timestamp ? new Date(timestamp) : new Date();
  const sixMonthsAgo = new Date(currentDate);
  sixMonthsAgo.setMonth(currentDate.getMonth() - 6);
  const minSoldDate = sixMonthsAgo.toISOString().split("T")[0];
  return minSoldDate;
};
