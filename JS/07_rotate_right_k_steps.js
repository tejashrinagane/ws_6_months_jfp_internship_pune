// Rotate an array to the right by k steps.
function rotateRight(arr, k) {
  if (arr.length === 0) return [];

  k = k % arr.length; // Handle k greater than the array length.
  const result = [];

  for (let i = arr.length - k; i < arr.length; i++) {
    result.push(arr[i]);
  }
  for (let i = 0; i < arr.length - k; i++) {
    result.push(arr[i]);
  }

  return result;
}

const numbers = [1, 2, 3, 4, 5];
console.log("Original array:", numbers);
console.log("Rotated array:", rotateRight(numbers, 2));
