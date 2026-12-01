import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import cars from "../data/Cars";
import { applyCoupon } from "../data/offers";
import CarImage from "../components/CarImage";
import { useCar } from "../context/CarContext";
import { useUI } from "../context/UIContext";
import { daysBetween, formatDate, formatINR, todayISO } from "../utils";

const EXTRAS = [
  { id: "insurance", label: "Full insurance cover", note: "Covers damage with no deductible", perDay: 400 },
  { id: "chauffeur", label: "Professional chauffeur", note: "An experienced local driver", perDay: 1500 },
  { id: "gps", label: "GPS navigation", note: "Offline maps included", perDay: 100 }
];
const LOCATIONS = ["Coimbatore Airport", "Gandhipuram Bus Stand", "RS Puram", "Peelamedu", "Saravanampatti", "Coimbatore Junction"];
const TIMES = Array.from({ length: 13 }, (_, i) => `${String(i + 8).padStart(2, "0")}:00`);
const GST_RATE = 0.18;

function Booking() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useUI();
  const { addBooking, isAvailable } = useCar();

  const car = cars.find((item) => item.id === Number(id));
  const today = todayISO();

  const [pickupDate, setPickupDate] = useState(params.get("pickup") || "");
  const [returnDate, setReturnDate] = useState(params.get("return") || "");
  const [pickupTime, setPickupTime] = useState("10:00");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [extras, setExtras] = useState({});
  const [couponInput, setCouponInput] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [error, setError] = useState("");

  if (!car) {
    return (
      <div className="page">
        <div className="empty">
          <h2>We couldn't find that car</h2>
          <Link to="/cars" className="btn">Explore cars</Link>
        </div>
      </div>
    );
  }

  const days = daysBetween(pickupDate, returnDate);
  const valid = days > 0;
  const available = valid ? isAvailable(car.id, pickupDate, returnDate) : true;

  const rental = valid ? days * car.price : 0;
  const chosenExtras = EXTRAS.filter((e) => extras[e.id]);
  const extrasTotal = valid ? chosenExtras.reduce((sum, e) => sum + e.perDay * days, 0) : 0;
  const coupon = appliedCode && valid ? applyCoupon(appliedCode, rental, days) : null;
  const discount = coupon?.ok ? coupon.amount : 0;
  const taxable = rental + extrasTotal - discount;
  const gst = Math.round(taxable * GST_RATE);
  const total = taxable + gst;
  const couponMessage = coupon && !coupon.ok ? coupon.error : couponError;

  function applyCode() {
    const code = couponInput.trim();
    if (!code) return;
    if (!valid) {
      setCouponError("Choose your dates first.");
      return;
    }
    const result = applyCoupon(code, rental, days);
    if (!result.ok) {
      setCouponError(result.error);
      setAppliedCode("");
      return;
    }
    setCouponError("");
    setAppliedCode(result.offer.code);
    toast(`${result.offer.code} applied`);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (pickupDate < today) return setError("Pickup date can't be in the past.");
    if (!valid) return setError("Return date must be after the pickup date.");
    if (!available) return setError("This car is already booked on some of those dates. Try different dates.");

    addBooking({
      carId: car.id,
      carName: car.name,
      image: car.image,
      price: car.price,
      pickupDate,
      returnDate,
      pickupTime,
      location,
      totalDays: days,
      extras: chosenExtras.map((x) => x.label),
      couponCode: coupon?.ok ? appliedCode : "",
      discount,
      gst,
      totalPrice: total
    });
    toast("Booking confirmed");
    navigate("/my-bookings");
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Book {car.name}</h1>
        <p>Choose your dates, pickup point and extras.</p>
      </header>

      <form className="booking-layout" onSubmit={handleSubmit}>
        <div className="stack">
          <section className="card">
            <h2 className="card-title">Trip details</h2>
            <div className="form-grid">
              <label className="field">
                <span>Pickup date</span>
                <input className="input" type="date" min={today} value={pickupDate} required
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    if (returnDate <= e.target.value) setReturnDate("");
                  }} />
              </label>
              <label className="field">
                <span>Return date</span>
                <input className="input" type="date" min={pickupDate || today} value={returnDate} required
                  onChange={(e) => setReturnDate(e.target.value)} />
              </label>
              <label className="field">
                <span>Pickup time</span>
                <select className="input" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)}>
                  {TIMES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Pickup location</span>
                <select className="input" value={location} onChange={(e) => setLocation(e.target.value)}>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </label>
            </div>
            {valid && !available && (
              <p className="alert alert-error">This car isn't free for those dates. Pick another range or another car.</p>
            )}
          </section>

          <section className="card">
            <h2 className="card-title">Extras</h2>
            <div className="option-list">
              {EXTRAS.map((x) => (
                <label key={x.id} className={`option ${extras[x.id] ? "on" : ""}`}>
                  <input type="checkbox" checked={Boolean(extras[x.id])}
                    onChange={(e) => setExtras({ ...extras, [x.id]: e.target.checked })} />
                  <span className="option-text"><strong>{x.label}</strong><small>{x.note}</small></span>
                  <span className="option-price">{formatINR(x.perDay)} / day</span>
                </label>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">Coupon</h2>
            <div className="coupon-row">
              <input className="input" placeholder="Enter a code, e.g. FIRST10" value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)} aria-label="Coupon code" />
              <button type="button" className="btn btn-ghost" onClick={applyCode}>Apply</button>
            </div>
            {couponMessage && <p className="form-error">{couponMessage}</p>}
            {coupon?.ok && <p className="form-ok">{appliedCode} applied. You save {formatINR(discount)}.</p>}
          </section>
        </div>

        <aside className="card summary">
          <CarImage src={car.image} alt={car.name} className="summary-image" />
          <h2>{car.name}</h2>
          <p className="muted">{formatINR(car.price)} / day</p>

          {valid && (
            <p className="trip-line">{formatDate(pickupDate)} at {pickupTime} to {formatDate(returnDate)}</p>
          )}

          <dl className="lines">
            <div><dt>Rental ({days || 0} {days === 1 ? "day" : "days"})</dt><dd>{formatINR(rental)}</dd></div>
            {chosenExtras.map((x) => (
              <div key={x.id}><dt>{x.label}</dt><dd>{formatINR(x.perDay * days)}</dd></div>
            ))}
            {discount > 0 && <div className="discount"><dt>Discount</dt><dd>-{formatINR(discount)}</dd></div>}
            <div><dt>GST (18%)</dt><dd>{formatINR(gst)}</dd></div>
            <div className="total"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
          </dl>

          {error && <p className="alert alert-error">{error}</p>}
          <button type="submit" className="btn btn-gold btn-block">Confirm booking</button>
          <p className="fine-print">You can cancel any time before pickup.</p>
        </aside>
      </form>
    </div>
  );
}

export default Booking;
