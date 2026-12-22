function promedio(nota1, nota2){

    const promedio = (nota1 + nota2) / 2;

    return promedio;
}

const notaExamen1 = 8;
const notaExamen2 = 9;

const promedioHistoria = promedio(notaExamen1, notaExamen2);

//console.log(promedioHistoria);

console.log(`El promedio de la materia Historia es: ${promedioHistoria}`);