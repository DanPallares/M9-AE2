var boton1 = document.querySelector("#like1")
var contador1 = document.querySelector("#likes1")

var boton2 = document.querySelector("#like2")
var contador2 = document.querySelector("#likes2")

var boton3 = document.querySelector("#like3")
var contador3 = document.querySelector("#likes3")

var likes1 = 0
var likes2 = 0
var likes3 = 0

boton1.addEventListener("click", function() {
    likes1++
    contador1.textContent = likes1 + " Like(s)"
})

boton2.addEventListener("click", function() {
    likes2++
    contador2.textContent = likes2 + " Like(s)"
})

boton3.addEventListener("click", function() {
    likes3++
    contador3.textContent = likes3 + " Like(s)"
})
