const cardContainer = document.querySelector(".cardWrapper");
const maleFilter = document.getElementById("male");
const femaleFilter = document.getElementById("female");
const showAll = document.getElementById("showAll");
const filterCont = document.querySelector(".filters");

let allBikes = [];
let availableBikes = [];

const updateCounts = (data) => {
  const showAllCount = document.getElementById("showAllCount");
  const maleCount = document.getElementById("maleCount");
  const femaleCount = document.getElementById("femaleCount");

  const maleBikes = data.filter((bike) => bike.gender === "MALE").length;
  const femaleBikes = data.filter((bike) => bike.gender === "FEMALE").length;

  showAllCount.textContent = data.length;
  maleCount.textContent = maleBikes;
  femaleCount.textContent = femaleBikes;
};

const fetchBikes = async () => {
  try {
    const res = await fetch(
      "https://challenges.brainster.tech/ajax_data/data.json"
    );
    const data = await res.json();
    allBikes = data.products;
    renderCards(allBikes);
    addBrandFilters(allBikes);
    updateCounts(allBikes);
    document.getElementById("showAll").classList.add("active-filter");
  } catch (err) {
    console.error("Error fetching bikes:", err);
  }
};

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
    p.textContent = `${bike.price} $`;

    innerTextDiv.append(h4, p);
    div.append(img, innerTextDiv);
    divParent.append(div);
    cardContainer.append(divParent);
  });
}

function addBrandFilters(data) {
  const brandSet = new Set();
  availableBikes = data.slice();

  data.forEach((bike) => {
    brandSet.add(bike.brand);
  });

  const filtersDiv = document.querySelector(".filters");
  filtersDiv.innerHTML = "";

  brandSet.forEach((brand) => {
    const bikesOfBrand = data.filter((bike) => bike.brand === brand);

    const p = document.createElement("p");
    p.classList.add("hoverOrange", "bikeType");
    p.textContent = brand;

    const badge = document.createElement("span");
    badge.classList.add("badge");
    badge.textContent = bikesOfBrand.length;

    p.appendChild(badge);
    filtersDiv.appendChild(p);
  });
}

function handleFilterClick(filterElements) {
  filterElements.forEach((filter) => {
    filter.addEventListener("click", () => {
      const allFilters = [
        document.querySelector("#showAll"),
        ...document.querySelectorAll(".genderFilter p"),
        ...document.querySelectorAll(".filters p"),
      ];

      allFilters.forEach((el) => el.classList.remove("active-filter"));

      filter.classList.add("active-filter");
    });
  });

  const filtersDiv = document.querySelector(".filters");
  filtersDiv.addEventListener("click", (e) => {
    if (e.target.tagName === "P") {
      const allFilters = [
        document.querySelector("#showAll"),
        ...document.querySelectorAll(".genderFilter p"),
        ...document.querySelectorAll(".filters p"),
      ];

      allFilters.forEach((el) => el.classList.remove("active-filter"));

      e.target.classList.add("active-filter");

      const selectedBrand = e.target.childNodes[0].nodeValue.trim();
      const filtered = availableBikes.filter(
        (bike) => bike.brand === selectedBrand
      );
      renderCards(filtered);
    }
  });
}

const showAllFilter = document.querySelector("#showAll");
const genderFilters = document.querySelectorAll(".genderFilter p");

handleFilterClick([showAllFilter, ...genderFilters]);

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
