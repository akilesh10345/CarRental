import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Calendar, Check, Cog, Fuel, Gauge, Heart, Star, Users } from "lucide-react";
import cars from "../data/Cars";
import CarCard from "../components/CarCard";
import CarImage from "../components/CarImage";
import { useAuth } from "../context/AuthContext";
import { useCar } from "../context/CarContext";
import { useUI } from "../context/UIContext";
import { formatINR } from "../utils";

function CarDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wishlist, toggleWishlist } = useCar();
  const { toast } = useUI();

  const car = cars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <div className="page">
        <div className="empty">
          <h2>We couldn't find that car</h2>
          <p>It may have been removed. Browse the full list instead.</p>
          <Link to="/cars" className="btn">Explore cars</Link>
        </div>
      </div>
    );
  }

  const saved = wishlist.includes(car.id);
  const similar = cars.filter((c) => c.category === car.category && c.id !== car.id).slice(0, 3);
  const specs = [
    { icon: Fuel, label: "Fuel", value: car.fuel },
    { icon: Cog, label: "Gearbox", value: car.transmission },
    { icon: Users, label: "Seats", value: car.seats },
    { icon: Calendar, label: "Year", value: car.year },
    { icon: Gauge, label: car.fuel === "Electric" ? "Range" : "Mileage", value: car.mileage }
  ];

  function handleSave() {
    if (!user) {
      toast("Sign in to save cars to your wishlist", "info");
      navigate("/login", { state: { from: location.pathname + location.search } });
      return;
    }
    toggleWishlist(car.id);
    toast(saved ? "Removed from wishlist" : "Saved to wishlist");
  }

  return (
    <div className="page">
      <Link to="/cars" className="back-link">Back to all cars</Link>

      <div className="details-layout">
        <div>
          <CarImage src={car.image} alt={car.name} className="details-image" />

          <section className="card detail-block">
            <h2>About this car</h2>
            <p>{car.description}</p>
            <h3>Features</h3>
            <ul className="feature-list">
              {car.features.map((f) => <li key={f}><Check size={16} />{f}</li>)}
            </ul>
          </section>
        </div>

        <aside className="card side-card">
          <span className="badge badge-static">{car.category}</span>
          <h1>{car.name}</h1>
          <p className="rating-line">
            <Star size={16} fill="currentColor" /> {car.rating} <span className="muted">({car.reviews} trips)</span>
          </p>
          <p className="big-price"><strong>{formatINR(car.price)}</strong> / day</p>

          <ul className="spec-grid">
            {specs.map(({ icon: Icon, label, value }) => (
              <li key={label}>
                <Icon size={18} />
                <span>{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>

          <Link to={`/booking/${car.id}${location.search}`} className="btn btn-gold btn-block">Book now</Link>
          <button type="button" className={`btn btn-ghost btn-block ${saved ? "is-saved" : ""}`} onClick={handleSave}>
            <Heart size={17} fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved to wishlist" : "Save to wishlist"}
          </button>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="section">
          <h2 className="section-title">Similar cars</h2>
          <div className="car-grid">{similar.map((c) => <CarCard key={c.id} car={c} />)}</div>
        </section>
      )}
    </div>
  );
}

export default CarDetails;
