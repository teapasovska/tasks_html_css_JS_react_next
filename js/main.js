const cardContainer = document.querySelector(".cardWrapper");
const maleFilter = document.getElementById("male");
const femaleFilter = document.getElementById("female");
const showAll = document.getElementById("showAll");

let allBikes = [];

const fetchBikes = async () => {
  try {
    const res = await fetch(
      "https://challenges.brainster.tech/ajax_data/data.json"
    );
    const data = await res.json();
    allBikes = data.products;
    console.log(allBikes);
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
