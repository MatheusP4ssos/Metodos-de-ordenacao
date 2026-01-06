const merge_sort = (nums, left, right) => {
  // caso base: se o array tiver um ou nenhum elemento
  if (left < right) {
    // encontrar o ponto médio do array
    const middle = Math.floor((left + right) / 2);

    // Ordena recursivamente a metade esquerda
    merge_sort(nums, left, middle);
    // Ordena recursivamente a metade direita
    merge_sort(nums, middle + 1, right);
    // Mescla as duas metades ordenadas
    merge(nums, left, middle, right);
  }
};

// Função para mesclar duas subarrays ordenadas
const merge = (nums, left, middle, right) => {
  const result = [];
  let i = left; // ponteiro para a subarray esquerda
  let j = middle + 1; // ponteiro para a subarray direita

  while (i <= middle && j <= right) {
    // enquanto houver elementos em ambas as subarrays
    if (nums[i] <= nums[j]) {
      // compara o menor da esquerda com o menor da direita
      result.push(nums[i++]); // adiciona o menor ao resultado
    } else {
      result.push(nums[j++]); // adiciona o menor ao resultado
    }
  }

  while (i <= middle) result.push(nums[i++]); // adiciona os elementos restantes da subarray esquerda
  while (j <= right) result.push(nums[j++]); // adiciona os elementos restantes da subarray direita

  // Copia os elementos ordenados de volta para o array original
  for (let k = 0; k < result.length; k++) {
    nums[left + k] = result[k];
  }
};

// Função principal para chamar o merge sort
const mergeSort = (nums) => {
  merge_sort(nums, 0, nums.length - 1);
  return nums;
};

console.log(mergeSort([5, 3, 6, 2, 10]));
console.log(mergeSort([64, 25, 12, 22, 11]));
