import { Link } from "react-router-dom";
import { offers } from "../data/offers";
import { useUI } from "../context/UIContext";

function Offers() {
  const { toast } = useUI();

  async function copy(code) {
    try {
      await navigator.clipboard.writeText(code);
      toast(`${code} copied`);
    } catch {
      toast(`Your code is ${code}`, "info");
    }
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Offers</h1>
        <p>Copy a code and apply it on the booking page.</p>
      </header>

      <div className="offer-grid">
        {offers.map((o) => (
          <article className="offer-card card" key={o.code}>
            <h2>{o.title}</h2>
            <p>{o.desc}</p>
            <div className="code-row">
              <code>{o.code}</code>
              <button type="button" className="btn btn-ghost" onClick={() => copy(o.code)}>Copy code</button>
            </div>
          </article>
        ))}
      </div>

      <p className="muted offers-foot">Only one code works per booking. <Link to="/cars" className="text-link">Find a car to use it on</Link></p>
    </div>
  );
}

export default Offers;
