// Shift all elements one position to the left.
function shiftLeft(arr) {
  if (arr.length === 0) return [];

  const result = [];
  for (let i = 1; i < arr.length; i++) {
    result.push(arr[i]);
  }
  result.push(arr[0]); // Move the first element to the end.
  return result;
}

const numbers = [10, 20, 30, 40, 50];
console.log("Original array:", numbers);
console.log("After left shift:", shiftLeft(numbers));
