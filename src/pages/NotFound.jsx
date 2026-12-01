import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page">
      <div className="empty">
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn">Back to dashboard</Link>
      </div>
    </div>
  );
}

export default NotFound;
