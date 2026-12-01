import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarCheck, CarFront, KeyRound, Wallet } from "lucide-react";
import cars from "../data/Cars";
import { offers } from "../data/offers";
import CarCard from "../components/CarCard";
import CarImage from "../components/CarImage";
import { useAuth } from "../context/AuthContext";
import { useCar } from "../context/CarContext";
import { formatINR, getStatus, todayISO } from "../utils";

const categories = ["Luxury", "SUV", "Sports", "Sedan", "Electric", "Budget"];

const steps = [
  { icon: CarFront, title: "Pick a car", text: "Filter by type, fuel and price. See what's free on your dates." },
  { icon: CalendarCheck, title: "Choose dates", text: "Select pickup and return. The total updates as you go." },
  { icon: KeyRound, title: "Pick up and drive", text: "Collect from the location you chose. Cancel any time before pickup." }
];

const reviews = [
  { name: "Karthik R.", car: "Toyota Innova Crysta", text: "Booked for a family trip to Ooty. Clean car, easy pickup, and the price matched what the site showed." },
  { name: "Divya M.", car: "Hyundai Creta", text: "Booking took two minutes and the coupon worked first try. I'll use it again for my next weekend trip." },
  { name: "Arun S.", car: "Porsche 911", text: "Treated myself for an anniversary. The car was spotless and the handover was quick." }
];

function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { bookings, wishlist } = useCar();
  const today = todayISO();
  const [form, setForm] = useState({ category: "All", pickup: "", ret: "" });

  const heroCar = cars.find((c) => c.id === 3);
  const featured = [...cars].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const activeTrips = bookings.filter((b) => ["upcoming", "active"].includes(getStatus(b))).length;
  const spent = bookings.filter((b) => b.status !== "cancelled").reduce((sum, b) => sum + b.totalPrice, 0);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (form.category !== "All") params.set("category", form.category);
    if (form.pickup && form.ret) {
      params.set("pickup", form.pickup);
      params.set("return", form.ret);
    }
    navigate(`/cars?${params.toString()}`);
  }

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <h1>Rent the car you'd actually want to drive.</h1>
          <p>
            Premium and everyday cars in Coimbatore, with clear pricing and no surprises. Cancel any time before pickup.
          </p>
          <Link to="/cars" className="btn btn-gold">Explore cars</Link>
        </div>
        <div className="hero-visual">
          <CarImage src={heroCar.image} alt={heroCar.name} />
        </div>
      </section>

      <form className="quick-search" onSubmit={handleSearch}>
        <label className="field">
          <span>Car type</span>
          <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>All</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Pickup date</span>
          <input className="input" type="date" min={today} value={form.pickup}
            onChange={(e) => setForm({ ...form, pickup: e.target.value, ret: form.ret <= e.target.value ? "" : form.ret })} />
        </label>
        <label className="field">
          <span>Return date</span>
          <input className="input" type="date" min={form.pickup || today} value={form.ret}
            onChange={(e) => setForm({ ...form, ret: e.target.value })} />
        </label>
        <button type="submit" className="btn">Find available cars</button>
      </form>

      {user && (
        <section className="section">
          <h2 className="section-title">Welcome back, {user.name.split(" ")[0]}</h2>
          <div className="stat-grid">
            <Link to="/my-bookings" className="stat"><strong>{activeTrips}</strong><span>Upcoming or active trips</span></Link>
            <Link to="/wishlist" className="stat"><strong>{wishlist.length}</strong><span>Saved cars</span></Link>
            <Link to="/my-bookings" className="stat"><strong>{formatINR(spent)}</strong><span>Spent on rentals</span></Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">Top rated cars</h2>
            <p className="muted">The cars our customers rate highest.</p>
          </div>
          <Link to="/cars" className="text-link">View all cars</Link>
        </div>
        <div className="car-grid">
          {featured.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Browse by type</h2>
        <div className="chips">
          {categories.map((c) => (
            <Link key={c} to={`/cars?category=${c}`} className="chip">{c}</Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How it works</h2>
        <div className="steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div className="step card" key={title}>
              <span className="step-num">{i + 1}</span>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section offer-strip">
        <div>
          <h2><Wallet size={20} /> Coupons you can use today</h2>
          <p>{offers.map((o) => o.code).join(", ")}. Apply any of them when you book.</p>
        </div>
        <Link to="/offers" className="btn btn-gold">See offers</Link>
      </section>

      <section className="section">
        <h2 className="section-title">What renters say</h2>
        <div className="review-grid">
          {reviews.map((r) => (
            <figure className="review card" key={r.name}>
              <blockquote>{r.text}</blockquote>
              <figcaption><strong>{r.name}</strong><span>Rented a {r.car}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
