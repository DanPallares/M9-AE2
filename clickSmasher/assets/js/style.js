alert("¡Bienvenido a Click Smasher! Da click en el botón + para sumar puntaje. Cada 10 puntos ganarás una vida extra, pero cuidado, si tardas mucho, perderás una vida. ¡Suerte!")

let nombre = prompt ("Ingresa tu nombre");
    document.getElementById("nombre").innerHTML = "Nombre: " + nombre;
    if (nombre === null || nombre.trim() === "") {
        let nombre = "Jugador";
        document.getElementById("nombre").innerHTML = "Nombre: " + nombre;
    }

let puntaje = 0;
    document.getElementById("puntaje").innerHTML = "Puntaje: " + puntaje;

let vidas = 3;
    const intervalo = 1400; // Intervalo en milisegundos (1 segundo)
    document.getElementById("vidas").innerHTML = "Vidas: " + vidas;
const disminuirVariable = () => {
    vidas -= 1;
    console.log(vidas);
    document.getElementById("vidas").innerHTML = "Vidas: " + vidas;
    if (vidas <= 0) {
        clearInterval(temporizador); // Detiene el temporizador cuando llega a 0
        alert(`GAME OVER\n Datos finales del jugador:\n Nombre: ${nombre}\n Puntaje: ${puntaje}`)
        alert("¿Quieres reiniciar el juego?"); location.reload()
    }
}

const temporizador = setInterval(disminuirVariable, intervalo);




let contador = 0;

const botonMas = document.getElementById("mas");
const puntajeAumento = document.getElementById("puntaje");
const vidaAumento = document.getElementById("vidas");

if (vidas > 0) {
    botonMas.addEventListener("click", function() {
    puntaje++;
    contador++;
    console.log(contador);
    if (contador > 9) {
    vidas++
    contador = 0
}
    puntajeAumento.textContent = "Puntaje: " + puntaje;
    vidaAumento.textContent = "Vidas: " + vidas;
    
})
} 


// const botonMenos = document.getElementById("menos");
// const vidasResta = document.getElementById("vidas");

// botonMenos.addEventListener("click", function() {
//     if (vidas >= 1) {
//     vidas = vidas + (-1)
//     vidasResta.textContent = "Vidas: " + vidas;
// } if (vidas < 1) {
//     alert(`GAME OVER\n Datos finales del jugador\n Nombre: ${nombre}\n Puntaje: ${puntaje}`)
//     confirm("¿Quieres reiniciar el juego?") ? location.reload() : alert("Gracias por jugar");
// }
// })
