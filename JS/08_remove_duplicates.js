// Remove all duplicate elements from an array.
function removeDuplicates(arr) {
  const result = [];

  for (const value of arr) {
    if (!result.includes(value)) {
      result.push(value);
    }
  }

  return result;
}

const numbers = [1, 2, 2, 3, 4, 3, 5, 1];
console.log("Original array:", numbers);
console.log("Without duplicates:", removeDuplicates(numbers));
