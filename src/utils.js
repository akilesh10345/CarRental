// Local date (not UTC) so "today" is correct for users in India
export const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const toUTC = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

export const daysBetween = (a, b) => (a && b ? Math.round((toUTC(b) - toUTC(a)) / 86400000) : 0);

export const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

export const formatDate = (s) => {
  if (!s) return "";
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

// cancelled | completed | active | upcoming
export function getStatus(b) {
  if (b.status === "cancelled") return "cancelled";
  const t = todayISO();
  if (t > b.returnDate) return "completed";
  if (t >= b.pickupDate) return "active";
  return "upcoming";
}
