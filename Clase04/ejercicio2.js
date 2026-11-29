let distancia = 35000;

if (distancia <= 1000) {console.log("pie");
} else if (distancia > 1000 && distancia <= 10000) {console.log("bicicleta");
} else if (distancia > 10000 && distancia <= 30000) {console.log("colectivo");
} else if (distancia > 30000 && distancia <= 100000) {console.log("auto");
} else {console.log("avion");
}

