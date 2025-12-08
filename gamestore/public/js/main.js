//calculo subtotal formulario compras
document.addEventListener('DOMContentLoaded', () => {
    // Cerrar alertas automáticamente
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.opacity = '0';
            alert.style.transition = 'opacity 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }, 3000);
    });

    // Calcular subtotal en tabla de compras
    document.querySelectorAll('tbody tr').forEach(row => {
        const cantidadInput = row.querySelector('.cantidad')
        if (!cantidadInput) return;
        
        const precio = parseFloat(row.querySelector('.precio').dataset.precio)
        const subtotal = row.querySelector('.subtotal')

        function actualizarSubtotal() {
            const cantidad = parseInt(cantidadInput.value) || 1
            subtotal.textContent = `$${(precio * cantidad).toFixed(2)}`
        }

        cantidadInput.addEventListener('input', actualizarSubtotal)
        actualizarSubtotal()
    });

    // Confirmar eliminación
    const deleteButtons = document.querySelectorAll('[data-confirm]');
    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (!confirm('¿Estás seguro de que deseas eliminar esto?')) {
                e.preventDefault();
            }
        });
    });

    // Forzar navegación de logout si algún script previene el enlace
    const logoutLinks = document.querySelectorAll('a[href="/auth/logout"]');
    logoutLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // prevenir comportamientos extraños y forzar la navegación completa
            e.preventDefault();
            window.location.href = '/auth/logout';
        });
    });
});