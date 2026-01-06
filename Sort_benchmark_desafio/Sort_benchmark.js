async function carregarDados() {
  try {
    const resposta = await fetch("./input.json");

    if (!resposta.ok) {
      throw new Error(`HTTP error! status: ${resposta.statusText}`);
    }

    const dados = await resposta.json();

    console.log("Dados carregados com sucesso:", dados);
    return dados;
  } catch (erro) {
    console.error("Erro ao carregar os dados:", erro);
    throw erro;
  }
}

function insection_sort(dados) {
  const n = dados.length;

  for (let i = 1; i < n; i++) {
    const temp = dados[i];

    let j = i - 1;
    while (j >= 0 && dados[j] > temp) {
      dados[j + 1] = dados[j];
      j--;
    }
    dados[j + 1] = temp;
  }
  return dados;
}

function bubble_sort(dados) {
  const n = dados.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (dados[j] > dados[j + 1]) {
        swap(dados, j, j + 1);
      }
    }
  }
  return dados;
}

function quick_sort(dados, left, right) {
  if (left < right) {
    const pivotIndex = partition(dados, left, right);
    quick_sort(dados, left, pivotIndex - 1);
    quick_sort(dados, pivotIndex + 1, right);
  }
  return dados;
}

const partition = (dados, left, right) => {
  const pivot = dados[right];
  let i = left;
  for (let j = left; j < right; j++) {
    if (dados[j] < pivot) {
      swap(dados, i, j);
      i++;
    }
  }
  swap(dados, i, right);
  return i;
};

const swap = (dados, a, b) => {
  const temp = dados[a];
  dados[a] = dados[b];
  dados[b] = temp;
};

async function executarBenchmark() {
  try {
    const dadosOriginais = await carregarDados();

    let inicioInsertion = performance.now();
    const dadosOrdenadosInsertion = insection_sort([...dadosOriginais]);
    let fimInsertion = performance.now();
    console.log(`Insertion Sort levou ${fimInsertion - inicioInsertion} ms`);

    const inicioBubble = performance.now();
    const dadosOrdenadosBubble = bubble_sort([...dadosOriginais]);
    const fimBubble = performance.now();
    console.log(`Bubble Sort levou ${fimBubble - inicioBubble} ms`);

    const inicioQuick = performance.now();
    const dadosOrdenadosQuick = quick_sort(
      [...dadosOriginais],
      0,
      dadosOriginais.length - 1
    );
    const fimQuick = performance.now();
    console.log(`Quick Sort levou ${fimQuick - inicioQuick} ms`);
  } catch (erro) {
    console.error("Erro ao executar o benchmark:", erro);
  }
}

executarBenchmark();
