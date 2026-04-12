export function narcissistic(value: number): boolean {
  const digits = Array.from(String(value), Number);
  const sum = digits.reduce(
    (acc, digit) => acc + Math.pow(digit, digits.length),
    0
  );
  return sum === value;
}
