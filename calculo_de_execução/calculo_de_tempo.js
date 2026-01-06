function calculo_de_tempo() {
  let x = 10;
  for (let i = 0; i < 1000000; i++) {
    x = -x;
  }
}

let inicio = performance.now();
calculo_de_tempo();
let fim = performance.now();
console.log(`Tempo de execução: ${fim - inicio} milissegundos`);
