const recursiveBinarySearch = (
  arr,
  target,
  left = 0,
  right = arr.length - 1
) => {
  if (left > right) {
    return -1; // Target not found
  }
  const mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) {
    return mid;
  }
  if (arr[mid] < target) {
    return recursiveBinarySearch(arr, target, mid + 1, right);
  }
  return recursiveBinarySearch(arr, target, left, mid - 1);
};

console.log(recursiveBinarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9], 5)); // Output: 4
console.log(recursiveBinarySearch([10, 20, 30, 40, 50], 25)); // Output: -1
