import React, { useEffect, useState } from 'react';
import './style.css';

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
        const res = await fetch('https://challenges.brainster.tech/ajax_data/data.json');
        const data: ProductData = await res.json();
        setBikes(data.products);
        setFilteredBikes(data.products);
        const uniqueBrands = Array.from(new Set(data.products.map(bike => bike.brand)));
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
    const filteredByBrand = bikes.filter(bike => bike.brand === brand);
    setFilteredBikes(filteredByBrand);
  };

  const handleGenderFilter = (gender: string | null) => {
    setSelectedGender(gender);
    setSelectedBrand(null);
    if (gender) {
      const filteredByGender = bikes.filter(bike => bike.gender === gender);
      setFilteredBikes(filteredByGender);
    } else {
      setFilteredBikes(bikes);
    }
  };

  const countBikesByGender = (gender: string) => {
    return bikes.filter(bike => bike.gender === gender).length;
  };

  const createCard = (data: Bike[]) => {
    return data.map((bike, index) => (
      <div key={index} className="card-parent">
        <div className="card-inner card-hover card-border">
          <img src={`./img/${bike.image}.png`} className="bikeImg" alt={bike.name} />
          <div className="cardInnerDiv">
            <h4>{bike.name}</h4>
            <p>{`${bike.price} $`}</p>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className='wrapper'>
      <div className="webName">
        <h1>Bikes</h1>
      </div>
      <div className="mainContainer d-flex">
        <div className="navContainer">
          <div className="FilterBy">
            <h2 className="boldNames">Filter by:</h2>
          </div>
          <div className="showAll">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <p className="bikeType hoverOrange" onClick={() => handleGenderFilter(null)}>Show All</p>
              <p>{bikes.length}</p>
            </div>
          </div>
          <div className="Gender">
            <h2 className="boldNames">Gender</h2>
            <div className="genderFilter">
              <div className='d-flex justify-content-spaceBetween'>
                <p
                  className={`hoverOrange ${selectedGender === 'MALE' ? 'selected' : ''}`}
                  onClick={() => handleGenderFilter('MALE')}
                >
                  Male
                </p>
                <p>{countBikesByGender('MALE')}</p>
              </div>
              <div className='d-flex justify-content-spaceBetween'>
                <p
                  className={`hoverOrange ${selectedGender === 'FEMALE' ? 'selected' : ''}`}
                  onClick={() => handleGenderFilter('FEMALE')}
                >
                  Female
                </p>
                <p>{countBikesByGender('FEMALE')}</p>
              </div>
            </div>
          </div>
          <div className="Brand">
            <h2 className="boldNames">Brand</h2>
            <div className="filters">
              {brands.map(brand => (
                <div
                  key={brand}
                  className={`filter ${selectedBrand === brand ? 'selected' : ''}`}
                  onClick={() => handleBrandClick(brand)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <p className="bikeType hoverOrange">{brand}</p>
                    <p>{bikes.filter(bike => bike.brand === brand).length}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="cardWrapper">
          {createCard(filteredBikes)}
        </div>
      </div>
    </div>
  );
};

export default Content;
