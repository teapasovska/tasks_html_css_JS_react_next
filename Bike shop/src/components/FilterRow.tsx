import React from "react";

interface FilterRowProps {
  label: string;
  badge: number;
  active: boolean;
  onClick: () => void;
}

const FilterRow: React.FC<FilterRowProps> = ({
  label,
  badge,
  active,
  onClick,
}) => (
  <div
    className={`filter-row${active ? " active-filter" : ""}`}
    onClick={onClick}
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      cursor: "pointer",
      width: "100%",
    }}
  >
    <span className="filter-label">{label}</span>
    <span className="badge">{badge}</span>
  </div>
);

export default FilterRow;
