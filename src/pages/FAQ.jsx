import { Link } from "react-router-dom";

const faqs = [
  { q: "What do I need to rent a car?", a: "A valid driving licence, a government photo ID and a payment method. Drivers must be 21 or older." },
  { q: "Can I cancel a booking?", a: "Yes. You can cancel any time before pickup from the My bookings page." },
  { q: "Is fuel included?", a: "No. Cars are handed over with a full tank (or full charge for electric cars) and should be returned the same way." },
  { q: "Is there a kilometre limit?", a: "Every rental includes 250 km per day. Extra kilometres are charged at the end of the trip." },
  { q: "What does the insurance extra cover?", a: "Full insurance covers accidental damage to the car with no deductible. Basic cover is included in every rental." },
  { q: "Can I get a car with a driver?", a: "Yes. Add the Professional chauffeur extra when you book." },
  { q: "How do coupons work?", a: "Enter a code on the booking page and tap Apply. One code works per booking." }
];

function FAQ() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Frequently asked questions</h1>
        <p>Quick answers about renting with DriveEasy.</p>
      </header>

      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>

      <p className="muted faq-foot">Still stuck? <Link to="/contact" className="text-link">Send us a message</Link></p>
    </div>
  );
}

export default FAQ;
