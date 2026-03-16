import { Link } from "react-router-dom";
import "../styles.css";

function Navbar() {
  return (
    <div className="navbar">
      <h2>MyShop</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </div>
  );
}

export default Navbar;