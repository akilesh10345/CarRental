import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";
import CarImage from "../components/CarImage";
import { useCar } from "../context/CarContext";
import { useUI } from "../context/UIContext";
import { formatDate, formatINR, getStatus } from "../utils";

const tabs = [
  { id: "all", label: "All" },
  { id: "upcoming", label: "Upcoming" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" }
];

function MyBookings() {
  const { bookings, cancelBooking } = useCar();
  const { toast } = useUI();
  const [tab, setTab] = useState("all");

  const withStatus = bookings.map((b) => ({ ...b, state: getStatus(b) }));
  const shown = tab === "all" ? withStatus : withStatus.filter((b) => b.state === tab);
  const countOf = (id) => (id === "all" ? withStatus.length : withStatus.filter((b) => b.state === id).length);

  function handleCancel(booking) {
    if (!window.confirm(`Cancel your booking for ${booking.carName}?`)) return;
    cancelBooking(booking.bookingId);
    toast("Booking cancelled", "info");
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>My bookings</h1>
        <p>Track and manage your rentals.</p>
      </header>

      {bookings.length === 0 ? (
        <div className="empty">
          <h2>No bookings yet</h2>
          <p>Pick a car and your trips will show up here.</p>
          <Link to="/cars" className="btn">Explore cars</Link>
        </div>
      ) : (
        <>
          <div className="tabs" role="tablist">
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id}
                className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
                {t.label} <span>{countOf(t.id)}</span>
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <div className="empty"><h2>Nothing in {tabs.find((t) => t.id === tab).label.toLowerCase()}</h2></div>
          ) : (
            <div className="booking-list">
              {shown.map((b) => (
                <article className="booking-card" key={b.bookingId}>
                  <CarImage src={b.image} alt={b.carName} />
                  <div className="booking-body">
                    <div className="booking-top">
                      <h2>{b.carName}</h2>
                      <span className={`status status-${b.state}`}>{b.state}</span>
                    </div>
                    <p className="booking-id">Booking {b.bookingId}</p>
                    <ul className="booking-meta">
                      <li><CalendarDays size={16} />{formatDate(b.pickupDate)}{b.pickupTime ? `, ${b.pickupTime}` : ""} to {formatDate(b.returnDate)} ({b.totalDays} {b.totalDays === 1 ? "day" : "days"})</li>
                      {b.location && <li><MapPin size={16} />{b.location}</li>}
                    </ul>
                    {b.extras?.length > 0 && <p className="muted">Extras: {b.extras.join(", ")}</p>}
                    <div className="booking-foot">
                      <p className="booking-total">{formatINR(b.totalPrice)} <small>incl. GST</small></p>
                      {b.state === "upcoming" && (
                        <button type="button" className="btn btn-danger" onClick={() => handleCancel(b)}>Cancel booking</button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyBookings;
