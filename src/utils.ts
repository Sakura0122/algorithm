export const swap = (arr: number[], num1: number, num2: number) => {
  [arr[num2], arr[num1]] = [arr[num1], arr[num2]];
}
