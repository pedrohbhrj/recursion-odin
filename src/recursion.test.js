import { fibs, fibsRec, mergeSort } from "./functions.js";

test("should return a fibbonaci sequence without recursion", () => {
  expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
test("should return a fibbonaci sequence with recursion", () => {
  expect(fibsRec(8, [])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
test("should return an empty list", () => {
  expect(mergeSort([])).toEqual([]);
});
test("should return an sorted list", () => {
  expect(mergeSort([73])).toEqual([73]);
});
test("should return an sorted list", () => {
  expect(mergeSort([13, 8, 5, 3, 2, 1, 1, 0])).toEqual([
    0, 1, 1, 2, 3, 5, 8, 13,
  ]);
});
