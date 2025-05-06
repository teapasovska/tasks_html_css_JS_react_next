const cardContainer = document.querySelector(".cardWrapper");
const maleFilter = document.getElementById("male");
const femaleFilter = document.getElementById("female");
const showAll = document.getElementById("showAll");
const filterCont = document.querySelector(".filters");

let allBikes = [];
let availableBikes = [];

const fetchBikes = async () => {
  try {
    const res = await fetch(
      "https://challenges.brainster.tech/ajax_data/data.json"
    );
    const data = await res.json();
    allBikes = data.products;
    renderCards(allBikes);
    addBrandFilters(allBikes);
  } catch (err) {
    console.error("Error fetching bikes:", err);
  }
};

// Function to filter bikes based on the search input
function renderCards(data) {
  cardContainer.innerHTML = "";
  data.forEach((bike) => {
    const divParent = document.createElement("div");
    divParent.classList.add("card-parent");

    const div = document.createElement("div");
    div.classList.add("card-inner");
    div.classList.add("card-hover");
    div.classList.add("card-border");

    const img = document.createElement("img");
    const imgNum = parseInt(bike.image);
    img.src = `./img/${imgNum}.png`;
    img.classList.add("bikeImg");

    const innerTextDiv = document.createElement("div");
    innerTextDiv.classList.add("cardInnerDiv");

    const h4 = document.createElement("h4");
    h4.textContent = bike.name;

    const p = document.createElement("p");
    p.textContent = bike.price;

    innerTextDiv.append(h4, p);
    div.append(img, innerTextDiv);
    divParent.append(div);
    cardContainer.append(divParent);
  });
}

function addBrandFilters(data) {
  let brandSet = new Set();
  availableBikes = data.slice();

  data.forEach((bike) => {
    brandSet.add(bike.brand);
  });

  const div = document.createElement("div");
  div.classList.add("filter");
  div.style.display = "flex";
  div.style.flexDirection = "column";

  brandSet.forEach((brand) => {
    const bikesOfBrand = data.filter((bike) => bike.brand === brand);

    const divFlex = document.createElement("div");
    divFlex.style.display = "flex";
    divFlex.style.justifyContent = "space-between";

    const p = document.createElement("p");
    p.textContent = brand;
    p.classList.add("hoverOrange");
    p.classList.add("bikeType");

    const badge = document.createElement("p");
    badge.textContent = bikesOfBrand.length;

    divFlex.append(p, badge);
    div.append(divFlex);
  });

  filterCont.append(div);

  div.addEventListener("click", (e) => {
    if (!e.target.classList.contains("bikeType")) return;

    const selectedBrand = e.target.textContent;
    const filtered = availableBikes.filter(
      (bike) => bike.brand === selectedBrand
    );
    renderCards(filtered);
  });
}

window.addEventListener("DOMContentLoaded", fetchBikes);

maleFilter.addEventListener("click", () => {
  const filtered = allBikes.filter((bike) => bike.gender === "MALE");
  renderCards(filtered);
});

femaleFilter.addEventListener("click", () => {
  const filtered = allBikes.filter((bike) => bike.gender === "FEMALE");
  renderCards(filtered);
});

showAll.addEventListener("click", () => {
  renderCards(allBikes);
});
