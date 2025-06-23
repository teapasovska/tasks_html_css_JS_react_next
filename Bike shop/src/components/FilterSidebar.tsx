import React from "react";
import FilterRow from "./FilterRow";

interface FilterSidebarProps {
  bikesLength: number;
  selectedBrand: string | null;
  selectedGender: string | null;
  brands: string[];
  countBikesByGender: (gender: string) => number;
  countBikesByBrand: (brand: string) => number;
  onShowAll: () => void;
  onGender: (gender: string) => void;
  onBrand: (brand: string) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  bikesLength,
  selectedBrand,
  selectedGender,
  brands,
  countBikesByGender,
  countBikesByBrand,
  onShowAll,
  onGender,
  onBrand,
}) => (
  <div className="navContainer">
    <div className="FilterBy">
      <h2 className="boldNames">Filter by:</h2>
    </div>
    <div className="showAll">
      <FilterRow
        label="Show All"
        badge={bikesLength}
        active={selectedBrand === null && selectedGender === null}
        onClick={onShowAll}
      />
    </div>
    <div className="Gender">
      <h2 className="boldNames">Gender</h2>
      <div className="filters">
        <FilterRow
          label="Male"
          badge={countBikesByGender("MALE")}
          active={selectedGender === "MALE"}
          onClick={() => onGender("MALE")}
        />
        <FilterRow
          label="Female"
          badge={countBikesByGender("FEMALE")}
          active={selectedGender === "FEMALE"}
          onClick={() => onGender("FEMALE")}
        />
      </div>
    </div>
    <div className="Brand">
      <h2 className="boldNames">Brand</h2>
      <div className="filters">
        {brands.map((brand) => (
          <FilterRow
            key={brand}
            label={brand}
            badge={countBikesByBrand(brand)}
            active={selectedBrand === brand}
            onClick={() => onBrand(brand)}
          />
        ))}
      </div>
    </div>
  </div>
);

export default FilterSidebar;
