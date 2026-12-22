const DAY = 24 * 60 * 60 * 1000;

const MONEY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatMoney = (amount) => MONEY.format(amount);

export const formatDay = (time) =>
  new Date(time).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const daysSince = (time) => Math.floor((Date.now() - new Date(time)) / DAY);

export const formatDaysAgo = (time) => {
  const days = daysSince(time);
  if (days < 1) return "today";
  return days === 1 ? "yesterday" : `${days} days ago`;
};

// An open deal that nobody has worked on for more than 60 days.
export const isStale = (deal) =>
  deal.status === "open" && daysSince(deal.last_activity_at) > 60;
