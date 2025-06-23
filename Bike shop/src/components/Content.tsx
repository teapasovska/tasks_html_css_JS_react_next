import React, { useEffect, useState } from "react";
import "./style.css";

interface Bike {
  name: string;
  price: string;
  image: string;
  brand: string;
  gender: string;
}

interface ProductData {
  products: Bike[];
}

const Content: React.FC = () => {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [filteredBikes, setFilteredBikes] = useState<Bike[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const res = await fetch(
          "https://challenges.brainster.tech/ajax_data/data.json"
        );
        const data: ProductData = await res.json();
        setBikes(data.products);
        setFilteredBikes(data.products);
        const uniqueBrands = Array.from(
          new Set(data.products.map((bike) => bike.brand))
        );
        setBrands(uniqueBrands);
      } catch (e) {
        alert(e);
      }
    };

    fetchBikes();
  }, []);

  const handleBrandClick = (brand: string) => {
    setSelectedBrand(brand);
    setSelectedGender(null);
    const filteredByBrand = bikes.filter((bike) => bike.brand === brand);
    setFilteredBikes(filteredByBrand);
  };

  const handleGenderFilter = (gender: string | null) => {
    setSelectedGender(gender);
    setSelectedBrand(null);
    if (gender) {
      const filteredByGender = bikes.filter((bike) => bike.gender === gender);
      setFilteredBikes(filteredByGender);
    } else {
      setFilteredBikes(bikes);
    }
  };

  const countBikesByGender = (gender: string) => {
    return bikes.filter((bike) => bike.gender === gender).length;
  };

  const createCard = (data: Bike[]) => {
    return data.map((bike, index) => (
      <div key={index} className="card-parent">
        <div className="card-inner card-hover card-border">
          <img
            src={`./img/${bike.image}.png`}
            className="bikeImg"
            alt={bike.name}
          />
          <div className="cardInnerDiv">
            <h4>{bike.name}</h4>
            <p>{`${bike.price} $`}</p>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="wrapper">
      <div className="webName">
        <h1>Bikes</h1>
      </div>
      <div className="mainContainer d-flex">
        <div className="navContainer">
          <div className="FilterBy">
            <h2 className="boldNames">Filter by:</h2>
          </div>
          <div className="showAll">
            <div
              className={`filter${
                selectedBrand === null && selectedGender === null
                  ? " active-filter"
                  : ""
              }`}
              onClick={() => {
                setSelectedBrand(null);
                setSelectedGender(null);
                setFilteredBikes(bikes);
              }}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                width: "100%",
              }}
            >
              <span
                className="bikeType hoverOrange"
                style={{ margin: 0, textAlign: "left" }}
              >
                Show All
              </span>
              <span className="badge">{bikes.length}</span>
            </div>
          </div>
          <div className="Gender">
            <h2 className="boldNames">Gender</h2>
            <div className="filters">
              <div
                className={`filter${
                  selectedGender === "MALE" ? " active-filter" : ""
                }`}
                onClick={() => handleGenderFilter("MALE")}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                <span
                  className="hoverOrange"
                  style={{ margin: 0, textAlign: "left" }}
                >
                  Male
                </span>
                <span className="badge">{countBikesByGender("MALE")}</span>
              </div>
              <div
                className={`filter${
                  selectedGender === "FEMALE" ? " active-filter" : ""
                }`}
                onClick={() => handleGenderFilter("FEMALE")}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                <span
                  className="hoverOrange"
                  style={{ margin: 0, textAlign: "left" }}
                >
                  Female
                </span>
                <span className="badge">{countBikesByGender("FEMALE")}</span>
              </div>
            </div>
          </div>
          <div className="Brand">
            <h2 className="boldNames">Brand</h2>
            <div className="filters">
              {brands.map((brand) => (
                <div
                  key={brand}
                  className={`filter${
                    selectedBrand === brand ? " active-filter" : ""
                  }`}
                  onClick={() => handleBrandClick(brand)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  <span
                    className="hoverOrange"
                    style={{ margin: 0, textAlign: "left" }}
                  >
                    {brand}
                  </span>
                  <span className="badge">
                    {bikes.filter((bike) => bike.brand === brand).length}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="cardWrapper">{createCard(filteredBikes)}</div>
      </div>
    </div>
  );
};

export default Content;
