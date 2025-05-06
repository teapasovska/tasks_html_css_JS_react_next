const cardContainer = document.querySelector(".cardWrapper");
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

window.addEventListener("DOMContentLoaded", fetchBikes);
