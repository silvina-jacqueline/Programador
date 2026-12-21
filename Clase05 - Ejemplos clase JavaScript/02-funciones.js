function calcularDescuento(precio, descuento){
    const desc = (precio*descuento)/100

    const preciocondescuento = precio - desc
    
    return preciocondescuento
}

const precioprenda = 10000;
const descuentohoy = 35;

const preciofinal = calcularDescuento(precioprenda, descuentohoy)

console.log(preciofinal)

console.log(`La prenda tiene el siguiente precio ${precioprenda}`)

console.log(`El precio de la prenda es ${precioprenda} y el vamos a aplicarle un descuento del ${descuentohoy}%`)

console.log(`El precio final del producto es ${preciofinal}`)
