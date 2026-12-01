import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import cars from "../data/Cars";
import CarCard from "../components/CarCard";
import { useCar } from "../context/CarContext";
import { daysBetween, formatDate, formatINR } from "../utils";

const categories = ["All", "Luxury", "SUV", "Sports", "Sedan", "Electric", "Budget"];
const maxPriceAll = Math.max(...cars.map((c) => c.price));

const sorters = {
  popular: (a, b) => b.reviews - a.reviews,
  rating: (a, b) => b.rating - a.rating,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price
};

function Cars() {
  const [params] = useSearchParams();
  const { isAvailable } = useCar();

  const pickup = params.get("pickup") || "";
  const ret = params.get("return") || "";
  const dated = daysBetween(pickup, ret) > 0;
  const dateQuery = dated ? `?pickup=${pickup}&return=${ret}` : "";

  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [fuel, setFuel] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [maxPrice, setMaxPrice] = useState(maxPriceAll);
  const [sort, setSort] = useState("popular");

  // Keep in sync when the navbar search or a category link changes the URL
  useEffect(() => {
    setSearch(params.get("search") || "");
    setCategory(params.get("category") || "All");
  }, [params]);

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cars
      .filter((car) =>
        (!q || `${car.name} ${car.brand}`.toLowerCase().includes(q)) &&
        (category === "All" || car.category === category) &&
        (fuel === "All" || car.fuel === fuel) &&
        (transmission === "All" || car.transmission === transmission) &&
        car.price <= maxPrice &&
        (!dated || isAvailable(car.id, pickup, ret))
      )
      .sort(sorters[sort]);
  }, [search, category, fuel, transmission, maxPrice, sort, dated, pickup, ret, isAvailable]);

  function reset() {
    setSearch("");
    setCategory("All");
    setFuel("All");
    setTransmission("All");
    setMaxPrice(maxPriceAll);
    setSort("popular");
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Explore our cars</h1>
        <p>Find the right car for your trip.</p>
      </header>

      {dated && (
        <p className="alert alert-info">
          Showing cars free from {formatDate(pickup)} to {formatDate(ret)}.
        </p>
      )}

      <div className="toolbar card">
        <input
          className="input"
          type="search"
          placeholder="Search by car or brand"
          aria-label="Search by car or brand"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filters">
          <label className="field">
            <span>Fuel</span>
            <select className="input" value={fuel} onChange={(e) => setFuel(e.target.value)}>
              <option>All</option><option>Petrol</option><option>Diesel</option><option>Electric</option>
            </select>
          </label>
          <label className="field">
            <span>Gearbox</span>
            <select className="input" value={transmission} onChange={(e) => setTransmission(e.target.value)}>
              <option>All</option><option>Automatic</option><option>Manual</option>
            </select>
          </label>
          <label className="field">
            <span>Sort by</span>
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Most booked</option>
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
          <label className="field">
            <span>Up to {formatINR(maxPrice)} / day</span>
            <input type="range" min={1000} max={maxPriceAll} step={500} value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className="chips">
        {categories.map((item) => (
          <button key={item} type="button" onClick={() => setCategory(item)} className={`chip ${category === item ? "active" : ""}`}>
            {item}
          </button>
        ))}
      </div>

      <p className="result-count">{results.length} {results.length === 1 ? "car" : "cars"} found</p>

      {results.length > 0 ? (
        <div className="car-grid">
          {results.map((car) => <CarCard key={car.id} car={car} query={dateQuery} />)}
        </div>
      ) : (
        <div className="empty">
          <h2>No cars match these filters</h2>
          <p>Try a different dates, raise the price limit, or clear the filters.</p>
          <button type="button" className="btn" onClick={reset}>Clear filters</button>
        </div>
      )}
    </div>
  );
}

export default Cars;
