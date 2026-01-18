import {swap} from "./utils";

export const selectSort = (arr: number[]): number[] => {
  if (arr.length < 2) return arr;

  const result = [...arr]
  const len = result.length;

  for (let i = 0; i < len; i++) {
    let minValueIndex = i
    for (let j = i + 1; j < len; j++) {
      minValueIndex = result[j] < result[minValueIndex] ? j : minValueIndex
    }
    swap(result, i, minValueIndex);
  }

  return result;
}

const arr = [5, 7, 9, 8, 4, 6, 2, 1, 3]

console.log(arr)
console.log(selectSort(arr));
