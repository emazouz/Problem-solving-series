function createPhoneNumber(numbers: number[]): string {
  const numStr = numbers.join("");
  return numStr.replace(/^(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
}
console.log(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0])); // "(123) 456-7890"
