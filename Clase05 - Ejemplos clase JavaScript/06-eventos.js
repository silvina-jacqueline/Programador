const contenedor = document.querySelector(' .contenedor')

console.log(contenedor)

const boton = document.getElementById('btn')

console.log(boton)

contenedor.addEventListener('mouseover', function(){
    contenedor.style.backgroundColor = 'blue'
})