import React, { useEffect, useState } from "react";
import "./style.css";
import FilterSidebar from "./FilterSidebar";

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

  // Separate count for brands and gender
  const countBikesByBrand = (brand: string) =>
    bikes.filter((bike) => bike.brand === brand).length;
  const countBikesByGender = (gender: string) =>
    bikes.filter((bike) => bike.gender === gender).length;

  const handleShowAll = () => {
    setSelectedBrand(null);
    setSelectedGender(null);
    setFilteredBikes(bikes);
  };

  return (
    <div className="wrapper">
      <div className="webName">
        <h1>Bikes</h1>
      </div>
      <div className="mainContainer d-flex">
        <FilterSidebar
          bikesLength={bikes.length}
          selectedBrand={selectedBrand}
          selectedGender={selectedGender}
          brands={brands}
          countBikesByGender={countBikesByGender}
          countBikesByBrand={countBikesByBrand}
          onShowAll={handleShowAll}
          onGender={handleGenderFilter}
          onBrand={handleBrandClick}
        />
        <div className="cardWrapper">
          {filteredBikes.map((bike, index) => (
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
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;
