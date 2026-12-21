const titulo = document.querySelector('h1');

console.log(titulo)

titulo.style.color = 'red'

//titulo.style.fontSize = '50px'

//titulo.style.backgroundColor = 'yellow'

titulo.classList.add('fondo')

const boton = document.getElementById('boton')

const texto = document.getElementById('texto')

//console.log(boton,texto)

boton.addEventListener('click', ()=>{
    texto.classList.toggle('invisible')
})

const aclaracion = document.getElementById('aclaracion')

console.log(aclaracion)

aclaracion.innerHTML = "<h1> este es un nuevo texto </h1>"

aclaracion.innerText = "Este es un nuevo nuevo nuevo texto"
