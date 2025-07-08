import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="header">
      <Link to="/">
        <img src="/images/raw/Girls-Listen-Music_0.jpg" alt="Music" />
        <h1>MUSIC DB</h1>
      </Link>
    </div>
  );
};

export default Navbar;
