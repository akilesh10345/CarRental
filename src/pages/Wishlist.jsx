import { Link } from "react-router-dom";
import cars from "../data/Cars";
import CarCard from "../components/CarCard";
import { useCar } from "../context/CarContext";

function Wishlist() {
  const { wishlist } = useCar();
  const saved = cars.filter((c) => wishlist.includes(c.id));

  return (
    <div className="page">
      <header className="page-head">
        <h1>Wishlist</h1>
        <p>Cars you've saved for later.</p>
      </header>

      {saved.length === 0 ? (
        <div className="empty">
          <h2>No saved cars yet</h2>
          <p>Tap the heart on any car to save it here.</p>
          <Link to="/cars" className="btn">Explore cars</Link>
        </div>
      ) : (
        <div className="car-grid">{saved.map((car) => <CarCard key={car.id} car={car} />)}</div>
      )}
    </div>
  );
}

export default Wishlist;
