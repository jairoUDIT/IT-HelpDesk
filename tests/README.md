# Pruebas manuales
Con el servidor iniciado:
1. Crear una incidencia válida: aparece con estado Abierta y tarjeta roja.
2. Intentar enviar campos vacíos: se rechaza.
3. Editar una incidencia: cambiar título, descripción y prioridad; guardar y comprobar que conserva su identificador y estado.
4. Recargar la página y reiniciar Java: los datos editados se conservan.
5. Intentar guardar la edición con título o descripción vacíos: se rechaza.
6. Cambiar estado: se actualiza el contador.
7. Buscar un título y filtrar por estado: se muestran las coincidencias.
8. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
9. Abrir /api/tickets en el navegador: se obtiene JSON.
