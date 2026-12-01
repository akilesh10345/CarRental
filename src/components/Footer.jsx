import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} DriveEasy Car Rental, Coimbatore</span>
      <div>
        <Link to="/offers">Offers</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  );
}

export default Footer;
