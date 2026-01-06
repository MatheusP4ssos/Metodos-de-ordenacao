const quickSort = (nums, left, right) => {
  if (left < right) {
    let pivot = partition(nums, left, right);
    quickSort(nums, left, pivot - 1);
    quickSort(nums, pivot + 1, right);
  }
  return nums;
};

const partition = (nums, left, right) => {
  let pivot = nums[right];
  let i = left;
  for (let j = left; j < right; j++) {
    if (nums[j] <= pivot) {
      swap(nums, j, i);
      i++;
    }
  }
  swap(nums, i, right);
  return i;
};

const swap = (nums, a, b) => {
  let temp = nums[a];
  nums[a] = nums[b];
  nums[b] = temp;
};

console.log(quickSort([5, 3, 6, 2, 10], 0, 4));
console.log(quickSort([64, 25, 12, 22, 11], 0, 4));
