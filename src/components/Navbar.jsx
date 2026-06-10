import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/products">Products</Link> |{" "}
      <Link to="/categories">Categories</Link> |{" "}
      <Link to="/contact">Contact</Link>
    </nav>
  );
}