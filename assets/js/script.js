// Modal para vista previa de proyectos

$(document).ready(function () {
    // recoger todas las miniaturas y las imágenes dentro de las tarjetas
    const imagenes = $('.card-img-top, .miniatura').map(function () {
        return $(this).attr('src');
    }).get();

    let indiceActual = 0;

    function abrirModalConSrc(src) {
        const idx = imagenes.indexOf(src);
        indiceActual = idx >= 0 ? idx : 0;
        $('#imagen-grande').attr('src', imagenes[indiceActual]);
        $('#modal').css('display', 'flex').hide().fadeIn();
    }

    $('.card-img-top, .miniatura').on('click', function () {
        const src = $(this).attr('src');
        abrirModalConSrc(src);
    });

    $('#siguiente').on('click', function () {
        if (imagenes.length === 0) return;
        indiceActual = (indiceActual + 1) % imagenes.length;
        $('#imagen-grande').fadeOut(function () {
            $(this).attr('src', imagenes[indiceActual]).fadeIn();
        });
    });

    $('#anterior').on('click', function () {
        if (imagenes.length === 0) return;
        indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
        $('#imagen-grande').fadeOut(function () {
            $(this).attr('src', imagenes[indiceActual]).fadeIn();
        });
    });

    $('#cerrar').on('click', function () {
        $('#modal').fadeOut();
    });

    // cerrar al hacer clic fuera de la imagen
    $('#modal').on('click', function (e) {
        if (e.target.id === 'modal') {
            $('#modal').fadeOut();
        }
    });

    // navegación con teclado cuando el modal está abierto
    $(document).on('keydown', function (e) {
        if (!$('#modal').is(':visible')) return;
        if (e.key === 'ArrowRight') {
            $('#siguiente').click();
        } else if (e.key === 'ArrowLeft') {
            $('#anterior').click();
        } else if (e.key === 'Escape') {
            $('#cerrar').click();
        }
    });

    // Actualizar año automáticamente en el footer
    const añoActual = new Date().getFullYear();
    $('#año-actual').text(añoActual);
});