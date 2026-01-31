exports.calculateCasualLeaves = (joiningDate) => {
  const today = new Date();

  const start =
    joiningDate.getFullYear() === today.getFullYear()
      ? joiningDate
      : new Date(today.getFullYear(), 0, 1); // Jan 1

  let months =
    (today.getFullYear() - start.getFullYear()) * 12 +
    (today.getMonth() - start.getMonth()) + 1;

  return months; // 1 per month
};
