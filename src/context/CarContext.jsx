import { createContext, useContext, useEffect, useMemo, useState } from "react";
import cars from "../data/Cars";
import { useAuth } from "./AuthContext";

const CarContext = createContext(null);

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function CarProvider({ children }) {
  const { user } = useAuth();
  const email = user?.email;

  const [allBookings, setAllBookings] = useState(() => read("driveeasy_bookings", []));
  const [wishlistMap, setWishlistMap] = useState(() => read("driveeasy_wishlist", {}));

useEffect(() => {
  localStorage.setItem("driveeasy_bookings", JSON.stringify(allBookings));
}, [allBookings]);

useEffect(() => {
  localStorage.setItem("driveeasy_wishlist", JSON.stringify(wishlistMap));
}, [wishlistMap]);

  // Each signed-in user only sees their own bookings and wishlist
  const bookings = useMemo(() => allBookings.filter((b) => b.userEmail === email), [allBookings, email]);
  const wishlist = email ? wishlistMap[email] || [] : [];

  function addBooking(booking) {
    const bookingId = `DE${Date.now().toString().slice(-8)}`;
    setAllBookings((current) => [
      { ...booking, bookingId, userEmail: email, status: "confirmed", createdAt: new Date().toISOString() },
      ...current
    ]);
    return bookingId;
  }

  function cancelBooking(bookingId) {
    setAllBookings((current) => current.map((b) => (b.bookingId === bookingId ? { ...b, status: "cancelled" } : b)));
  }

  function toggleWishlist(carId) {
    if (!email) return;
    setWishlistMap((map) => {
      const current = map[email] || [];
      return { ...map, [email]: current.includes(carId) ? current.filter((id) => id !== carId) : [...current, carId] };
    });
  }

  // Same-day handover is allowed: a new pickup can equal an existing return date
  function isAvailable(carId, start, end) {
    return !allBookings.some(
      (b) => b.carId === carId && b.status === "confirmed" && start < b.returnDate && end > b.pickupDate
    );
  }

  return (
    <CarContext.Provider value={{ cars, bookings, wishlist, addBooking, cancelBooking, toggleWishlist, isAvailable }}>
      {children}
    </CarContext.Provider>
  );
}

export function useCar() {
  const ctx = useContext(CarContext);
  if (!ctx) throw new Error("useCar must be used inside CarProvider");
  return ctx;
}
