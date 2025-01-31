function addBorder(picture) {
  const rowWithStars = picture[0].length + 2;
  const border = "*".repeat(rowWithStars);

  const matrixBorder = [border];

  for (let i = 0; i < picture.length; i++) {
    matrixBorder.push("*" + picture[i] + "*");
  }

  matrixBorder.push(border);

  return matrixBorder;
}

console.log(addBorder(["abc", "ded"]));

// //user input if needed

// const userInput = prompt("Enter some words||chars separated by commas:");
// if (userInput !== null) {
//   const userArray = userInput.split(",");
//   for (let i = 0; i < userArray.length; i++) {
//     userArray[i] = userArray[i].trim();
//   }
//   console.log(addBorder(userArray));
// }
