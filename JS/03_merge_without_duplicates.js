// Merge two arrays without duplicate values.
function mergeWithoutDuplicates(arr1, arr2) {
  const result = [];

  for (const value of arr1) {
    if (!result.includes(value)) result.push(value);
  }

  for (const value of arr2) {
    if (!result.includes(value)) result.push(value);
  }

  return result;
}

const first = [1, 2, 3, 4];
const second = [3, 4, 5, 6];
console.log("Merged array:", mergeWithoutDuplicates(first, second));
