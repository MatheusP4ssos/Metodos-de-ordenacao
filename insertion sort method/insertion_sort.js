const insertionSort = (nums) => {
  const N = nums.length;

  for (let i = 1; i < N; i++) {
    const aux = nums[i];

    let j = i - 1;
    while (j >= 0 && nums[j] > aux) {
      nums[j + 1] = nums[j];
      j--;
    }
    nums[j + 1] = aux;
  }
  return nums;
};

console.log(insertionSort([5, 3, 6, 2, 10])); // [2, 3, 5, 6, 10]
console.log(insertionSort([64, 25, 12, 22, 11])); // [11, 12, 22, 25, 64]
