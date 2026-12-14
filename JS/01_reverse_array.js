// Reverse an array manually (without using reverse()).
function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

const numbers = [10, 20, 30, 40, 50];
console.log("Original array:", numbers);
console.log("Reversed array:", reverseArray(numbers));
