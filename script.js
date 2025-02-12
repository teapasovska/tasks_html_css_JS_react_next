const images = [
  "img/image1.jpg",
  "img/image2.jpg",
  "img/image3.jpg",
  "img/image4.jpg",
];

let currentIndex = 0;
const imageDisplay = document.querySelector("#imageDisplay");
const previousBtn = document.querySelector("#previousBtn");
const nextBtn = document.querySelector("#nextBtn");

function fixImageSize() {
  const maxWidth = window.innerWidth * 0.8;
  const maxHeight = 500;
  imageDisplay.style.width = `${Math.min(maxWidth, 800)}px`;
  imageDisplay.style.height = "auto";
  imageDisplay.style.display = "block";
  imageDisplay.style.margin = "0 auto";
}
fixImageSize();

function updateImage() {
  imageDisplay.src = images[currentIndex];
  updateButtons();
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < images.length - 1) {
    currentIndex++;
    updateImage();
  }
});

previousBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateImage();
  }
});

function updateButtons() {
  previousBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === images.length - 1;
}

updateButtons();

function keyPress(event) {
  if (event.key === "ArrowRight" && currentIndex < images.length - 1) {
    currentIndex++;
    updateImage();
  } else if (event.key === "ArrowLeft" && currentIndex > 0) {
    currentIndex--;
    updateImage();
  }
}

document.addEventListener("keydown", keyPress);
