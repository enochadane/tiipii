export const getSixMonthsAgo = () => {
  const currentDate = new Date();
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(currentDate.getMonth() - 6);
  const minSoldDate = sixMonthsAgo.toISOString().split("T")[0];
  return minSoldDate;
};
