import { Link, useLocation, useNavigate } from "react-router-dom";
import { Cog, Fuel, Heart, Star, Users } from "lucide-react";
import CarImage from "./CarImage";
import { useAuth } from "../context/AuthContext";
import { useCar } from "../context/CarContext";
import { useUI } from "../context/UIContext";
import { formatINR } from "../utils";

// `query` carries chosen dates (e.g. "?pickup=...&return=...") through to the details page
export default function CarCard({ car, query = "" }) {
  const { user } = useAuth();
  const { wishlist, toggleWishlist } = useCar();
  const { toast } = useUI();
  const navigate = useNavigate();
  const location = useLocation();
  const saved = wishlist.includes(car.id);

  function handleHeart() {
    if (!user) {
      toast("Sign in to save cars to your wishlist", "info");
      navigate("/login", { state: { from: location.pathname + location.search } });
      return;
    }
    toggleWishlist(car.id);
    toast(saved ? "Removed from wishlist" : "Saved to wishlist");
  }

  return (
    <article className="car-card">
      <div className="car-media">
        <CarImage src={car.image} alt={car.name} />
        <span className="badge">{car.category}</span>
        <button
          type="button"
          className={`heart ${saved ? "on" : ""}`}
          onClick={handleHeart}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${car.name} from wishlist` : `Save ${car.name} to wishlist`}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="car-info">
        <div className="car-title">
          <h3>{car.name}</h3>
          <span className="rating"><Star size={14} fill="currentColor" />{car.rating}</span>
        </div>

        <ul className="spec-row">
          <li><Fuel size={15} />{car.fuel}</li>
          <li><Cog size={15} />{car.transmission}</li>
          <li><Users size={15} />{car.seats} seats</li>
        </ul>

        <div className="car-foot">
          <p className="price"><strong>{formatINR(car.price)}</strong> / day</p>
          <Link className="btn-link" to={`/cars/${car.id}${query}`}>View details</Link>
        </div>
      </div>
    </article>
  );
}
