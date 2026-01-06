const selectionSort = (nums) => {
  const n = nums.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < n; j++) {
      if (nums[j] < nums[minIndex]) minIndex = j;
    }

    if (minIndex !== i) swap(nums, i, minIndex);
  }
  return nums;
};

const swap = (nums, a, b) => {
  const aux = nums[a];
  nums[a] = nums[b];
  nums[b] = aux;
};

console.log(selectionSort([5, 3, 6, 2, 10])); // [2, 3, 5, 6, 10]
console.log(selectionSort([64, 25, 12, 22, 11])); // [11, 12, 22, 25, 64]
