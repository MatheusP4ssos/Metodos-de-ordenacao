function binarySearch(Array, target) {
  let left = 0;
  let right = Arra.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (Arra[mid] === target) {
      return mid;
    }
    if (Arra[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}
const numbers = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
const target = 7;
const result = binarySearch(numbers, target);
console.log("Target found at index:", result);
