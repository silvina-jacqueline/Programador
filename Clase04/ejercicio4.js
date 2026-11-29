let numeros = [10, 45, 3, 99, 27, 56, 12, 88, 7, 34];
let mayor = numeros[0];

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > mayor) {
    mayor = numeros[i];
  }
}

console.log(`El mayor es: ${mayor}`);