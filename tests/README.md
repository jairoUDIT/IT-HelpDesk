# Pruebas manuales
Con el servidor iniciado:
1. Crear una incidencia válida: aparece con estado Abierta y tarjeta roja.
2. Cambiar el estado a En curso y Resuelta: la tarjeta pasa a amarillo y verde, respectivamente, y se actualiza el contador.
3. Comprobar que el estado sigue visible como texto y que los colores se conservan tras recargar la página y reiniciar Java.
4. Intentar enviar campos vacíos: se rechaza.
5. Buscar un título y filtrar por estado: se muestran las coincidencias.
6. Reiniciar Java: se conservan los datos.
7. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
8. Abrir /api/tickets en el navegador: se obtiene JSON.
