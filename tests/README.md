# Pruebas manuales
Con el servidor iniciado:
1. Sin incidencias registradas, comprobar que la lista invita a crear una incidencia.
2. Crear una incidencia y buscar un texto que no coincida: se muestra un mensaje diferente que indica que no hay coincidencias y ofrece «Limpiar búsqueda y filtros».
3. Filtrar por un estado sin incidencias: aparece el mismo mensaje de falta de coincidencias; pulsar «Limpiar búsqueda y filtros» restaura los criterios y vuelve a mostrar la incidencia.
4. Combinar una búsqueda sin coincidencias con un filtro: el mensaje sigue indicando que no hay resultados; limpiar ambos criterios restaura la lista.
5. Intentar enviar campos vacíos: se rechaza.
6. Cambiar estado: se actualiza el contador.
7. Buscar un título y filtrar por estado: se muestran las coincidencias.
8. Reiniciar Java: se conservan los datos.
9. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
10. Abrir /api/tickets en el navegador: se obtiene JSON.
