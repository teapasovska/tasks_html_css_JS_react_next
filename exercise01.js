function isValidIPv4(input) {
  const parts = input.split(".");
  if (parts.length !== 4) return false;

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!/^[0-9]+$/.test(part)) return false;
    const num = +part;
    if (num < 0 || num > 255) return false;
  }
  return true;
}

console.log(isValidIPv4("172.16.254.1"));
console.log(isValidIPv4("172.316.254.1"));
console.log(isValidIPv4(".254.255.1"));

// //user input if needed

// const userInput = prompt("Enter an IPv4 address:");
// if (userInput !== null) {
//   console.log(`The adress is valid? => ${isValidIPv4(userInput)}`);
// }
