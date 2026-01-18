import {swap} from "./utils";

export const insertSort = (arr: number[]): number[] => {
  if (arr.length < 2) return arr;

  const result = [...arr]
  const len = result.length;

  for (let i = 1; i < len; i++) {
    let j = i

    while (j > 0 && result[j] < result[j - 1]) {
      swap(result, j, j - 1)
      j--
    }
  }

  return result;
}

const arr = [5, 7, 9, 8, 4, 6, 2, 1, 3]

console.log(arr)
console.log(insertSort(arr));
