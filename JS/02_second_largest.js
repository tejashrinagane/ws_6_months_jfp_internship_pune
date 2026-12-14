// Find the second-largest distinct number in an array.
function secondLargest(arr) {
  if (arr.length < 2) return null;

  let largest = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num < largest) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}

const numbers = [12, 35, 1, 10, 34, 1];
console.log("Array:", numbers);
console.log("Second-largest number:", secondLargest(numbers));
