// Find the common elements (intersection) of two arrays.
function intersection(arr1, arr2) {
  const result = [];

  for (const value of arr1) {
    if (arr2.includes(value) && !result.includes(value)) {
      result.push(value);
    }
  }

  return result;
}

const first = [1, 2, 3, 4, 5];
const second = [3, 4, 5, 6, 7];
console.log("First array:", first);
console.log("Second array:", second);
console.log("Intersection:", intersection(first, second));
