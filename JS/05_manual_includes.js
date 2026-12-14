// Manual version of the includes() method.
function manualIncludes(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return true;
    }
  }
  return false;
}

const fruits = ["apple", "banana", "mango"];
console.log("Is banana present?", manualIncludes(fruits, "banana"));
console.log("Is orange present?", manualIncludes(fruits, "orange"));
