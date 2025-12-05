// Arreglo para almacenar las tareas
let tareas = [];

// IDs disponibles del 1 al 100
let idsDisponibles = Array.from({length: 100}, (_, i) => i + 1);

// Genera un ID único del 1 al 100
function generarId() {
    if (idsDisponibles.length === 0) {
        return null; // No hay IDs disponibles
    }
    const indice = Math.floor(Math.random() * idsDisponibles.length);
    const id = idsDisponibles[indice];
    idsDisponibles.splice(indice, 1); // Elimina el ID usado
    return id;
}

// Libera un ID cuando se elimina una tarea
function liberarId(id) {
    if (!idsDisponibles.includes(id)) {
        idsDisponibles.push(id);
        idsDisponibles.sort((a, b) => a - b);
    }
}

// Muestra todas las tareas en la interfaz
function mostrarTareas() {
    const lista = document.getElementById("listaTareas");
    lista.innerHTML = "";
    tareas.forEach((tarea, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${tarea.texto} (ID: ${tarea.id}, Fecha: ${tarea.fecha})`;
        lista.appendChild(li);
    });
}

// Agrega una nueva tarea
function agregarTarea(texto) {
    const mensaje = document.getElementById("mensaje");
    if (!texto.trim()) {
        mensaje.textContent = "No puedes agregar una tarea vacía.";
        return;
    }
    if (idsDisponibles.length === 0) {
        mensaje.textContent = "No hay más IDs disponibles. Elimina una tarea para agregar otra.";
        return;
    }
    mensaje.textContent = "";
    const nuevaTarea = {
        id: generarId(),
        texto: texto,
        fecha: new Date().toLocaleString()
    };
    tareas.push(nuevaTarea);
    mostrarTareas();
}

// Elimina una tarea por su ID
function eliminarTarea(id) {
    const index = tareas.findIndex(tarea => tarea.id === id);
    if (index !== -1) {
        liberarId(tareas[index].id);
        tareas.splice(index, 1);
        mostrarTareas();
    }
}

// Evento principal
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("formTarea").addEventListener("submit", function(e) {
        e.preventDefault();
        const input = document.getElementById("inputTarea");
        agregarTarea(input.value);
        input.value = "";
    });

    document.getElementById("boton-eliminar").addEventListener("click", function() {
        const id = prompt("Ingresa el ID de la tarea a eliminar:");
        if (id !== null && id.trim() !== "") {
            eliminarTarea(Number(id));
        }
    });

    mostrarTareas();
});