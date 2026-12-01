import { Link } from "react-router-dom";
import { BadgeIndianRupee, CalendarCheck, ShieldCheck } from "lucide-react";
import cars from "../data/Cars";

const features = [
  { icon: ShieldCheck, title: "Well-kept cars", text: "Every car is cleaned and checked before each handover." },
  { icon: CalendarCheck, title: "Simple booking", text: "Pick dates, see the full price, and confirm in a few taps." },
  { icon: BadgeIndianRupee, title: "Clear pricing", text: "Rental, extras and GST are all shown before you pay." }
];

function About() {
  return (
    <div className="page">
      <section className="card about-section">
        <h1>About DriveEasy</h1>
        <p className="lead">
          DriveEasy is a car rental service in Coimbatore. We make renting simple, from a small hatchback for the week to a
          luxury sedan for the weekend.
        </p>

        <div className="stat-grid">
          <div className="stat"><strong>{cars.length}</strong><span>Cars in our fleet</span></div>
          <div className="stat"><strong>6</strong><span>Pickup points in the city</span></div>
          <div className="stat"><strong>24/7</strong><span>Roadside support</span></div>
        </div>

        <h2>Why renters choose us</h2>
        <div className="about-features">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title}><Icon size={22} /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>

        <Link to="/cars" className="btn">Explore our cars</Link>
      </section>
    </div>
  );
}

export default About;
