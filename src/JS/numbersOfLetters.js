const lENGTH = 4;
const numbersNames = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
];

function getName(integer) {
  if (integer < 10) {
    return numbersNames[integer];
  }
  return getName(Math.floor(integer / 10)) + getName(integer % 10);
}

export function numbersOfLetters(integer) {
  const listNumberOfLetters = [];
  let value = getName(integer);
  while (true) {
    listNumberOfLetters.push(value);

    if (value === "four") {
      break;
    }

    value = getName(value.length);
  }

  return listNumberOfLetters;
}

console.log("numbersOfLetters :", numbersOfLetters(10));
