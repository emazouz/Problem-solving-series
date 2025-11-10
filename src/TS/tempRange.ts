function solution(list: number[]): string {
  const result: string[] = [];
  
  let tempRange: number[] = [];

  for (let i = 0; i < list.length; i++) {
    const currentNum = list[i];
    const nextNum = list[i + 1];

    tempRange.push(currentNum);

    const isBreak = (nextNum === undefined) || (nextNum - currentNum !== 1);

    if (isBreak) {
      if (tempRange.length >= 3) {
        result.push(`${tempRange[0]}-${tempRange[tempRange.length - 1]}`);
      } else {
        result.push(tempRange.map(String).join(','));
      }

      tempRange = [];
    }
  }

  return result.join(',');
}


console.log(
  "-10--8,-6,-3-1,3-5,7-11,14,15,17-20 :",

  solution([
    -10, -9, -8, -6, -3, -2, -1, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 14, 15, 17, 18,
    19, 20,
  ])
);
