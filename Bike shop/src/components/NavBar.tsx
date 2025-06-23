import "./style.css";
const NavBar = () => {
    return <div className="wrapper">
            <nav className="d-flex align-items-center justify-content-spaceBetween navigation">
		<a href="#">
			<img src="img/logo.png" alt="bikeLogo" className="logo" />

		</a>

        <div className="ul-wrapper">
          <ul className="ul-list ">
            <li className="underline color-gray">Home</li>
            <li className="underline color-gray">Bikes</li>
            <li className="underline color-gray">Gear</li>
            <li className="underline color-gray">Parts</li>
            <li className="underline color-gray">Tires</li>
            <li className="underline color-gray">Servide-Info</li>
            <li className="underline color-gray">Catalogues</li>
            <li className="underline color-gray">Contact</li>
          </ul>
        </div>

        <div className="search-shop">
          <i className="fas fa-search hoverOrange"></i>
          <i className="fas fa-shopping-bag hoverOrange"></i>
        </div>
      </nav>
    </div>
}
export default NavBar