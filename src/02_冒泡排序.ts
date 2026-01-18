import {swap} from "./utils";

export const bubbleSort = (arr: number[]): number[] => {
  if (arr.length < 2) return arr;

  const result = [...arr]
  const len = result.length;

  for (let i = 0; i < len - 1; i++) {
    let swapped = false
    for (let j = 0; j < len - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        swap(result, j, j + 1);
        swapped = true;
      }
    }

    if (!swapped) break;
  }

  return result;
}

const arr = [5, 7, 9, 8, 4, 6, 2, 1, 3]

console.log(arr)
console.log(bubbleSort(arr));
