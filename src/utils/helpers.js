
export const formatNaira = (amount) => {
  const value = parseFloat(amount) || 0;
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(Math.floor(value));
};