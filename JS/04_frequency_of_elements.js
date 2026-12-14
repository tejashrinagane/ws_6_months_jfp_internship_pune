// Find the frequency (number of occurrences) of each element.
function findFrequency(arr) {
  const frequency = {};

  for (const value of arr) {
    if (frequency[value] === undefined) {
      frequency[value] = 1;
    } else {
      frequency[value]++;
    }
  }

  return frequency;
}

const numbers = [1, 2, 2, 3, 1, 2, 4, 3];
console.log("Array:", numbers);
console.log("Frequency:", findFrequency(numbers));
