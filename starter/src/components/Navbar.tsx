import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => (
  <nav>
    <Link to="/">RESTAURANT</Link>
    <Link to="/favorites">❤️</Link>
  </nav>
);

export default Navbar;
