// Definimos la variable numérica
let Conexiones = 500;
let numeroSolicitudes = 2; 

// Seleccionamos el elemento por su ID
let textoConexiones = document.getElementById("numeroConexiones");
let textoSolicitudes = document.getElementById("numeroConexiones");
let cantidadSolicitudes = document.getElementById("numeroSolicitudes")

// Cambiamos su contenido
textoConexiones.textContent = `Tus conexiones (${Conexiones})`;
cantidadSolicitudes.textContent = `Solicitudes de conexión (${numeroSolicitudes})`;

const solicitudes = document.querySelectorAll(".solicitud");

solicitudes.forEach(function (solicitud) {
    const botones = solicitud.querySelectorAll("button");
    const aceptarBtn = botones[0];
    const rechazarBtn = botones[1];

    // Evento para botón ACEPTAR
    aceptarBtn.addEventListener("click", function () {
      // Eliminar el <li> completo
        solicitud.remove();

        // Incrementar el número de conexiones
        Conexiones++;
        textoConexiones.innerText = `Tus conexiones (${Conexiones})`;
        numeroSolicitudes--;
        cantidadSolicitudes.innerText = `Solicitudes de conexión (${numeroSolicitudes})`;
    });

    // Evento para botón RECHAZAR
    rechazarBtn.addEventListener("click", function () {
      // Eliminar el <li> completo
        solicitud.remove();
        numeroSolicitudes--;
        cantidadSolicitudes.innerText = `Solicitudes de conexión (${numeroSolicitudes})`;
    });
})



document.addEventListener("DOMContentLoaded", function() {
    const botonEditar = document.querySelector('#perfil a[href="editar"]');
    const nombre = document.querySelector('#perfil h1');
    const descripcion = document.querySelectorAll('#perfil p');
    let editando = false;

    botonEditar.addEventListener('click', function(e) {
        e.preventDefault();
        if (!editando) {
            // Cambiar a modo edición
            nombre.innerHTML = `<input type="text" id="input-nombre" value="${nombre.textContent}">`;
            descripcion.forEach((p, i) => {
                p.innerHTML = `<textarea id="input-desc${i}">${p.textContent}</textarea>`;
            });
            botonEditar.textContent = "Guardar";
            editando = true;
        } else {
            // Guardar cambios
            const nuevoNombre = document.getElementById('input-nombre').value;
            nombre.textContent = nuevoNombre;
            descripcion.forEach((p, i) => {
                const nuevoTexto = document.getElementById(`input-desc${i}`).value;
                p.textContent = nuevoTexto;
            });
            botonEditar.textContent = "Editar perfil";
            editando = false;
        }
    });
});

