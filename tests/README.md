# Pruebas manuales
Con el servidor iniciado:
1. Crear una incidencia válida: aparece con estado Abierta y muestra «Incidencia registrada.».
2. Intentar enviar campos vacíos: se rechaza.
3. Cambiar estado: se actualiza el contador y muestra «Estado actualizado.».
4. Buscar un título y filtrar por estado: se muestran las coincidencias.
5. Reiniciar Java: se conservan los datos.
6. Cancelar la confirmación de eliminación: la incidencia permanece y no se muestra el mensaje de eliminación.
7. Confirmar la eliminación: la incidencia desaparece y muestra «Incidencia eliminada.»; no vuelve tras reiniciar.
8. Abrir /api/tickets en el navegador: se obtiene JSON.

10. Crear tres incidencias con títulos fáciles de distinguir. Cada una debe aparecer con estado `Abierta` y tarjeta roja.
11. Cambiar la primera a `En curso` y la segunda a `Resuelta`. Comprobar que sus tarjetas pasan a amarillo y verde, respectivamente, y que la tercera sigue roja. El estado debe seguir identificándose por su texto y los contadores deben actualizarse.
12. Filtrar por cada estado. Debe aparecer solo la incidencia correspondiente y conservar el color asociado a ese estado.
13. Quitar el filtro y buscar cada título. La incidencia encontrada debe conservar su color; probar también una búsqueda junto con un filtro de estado.
14. Recargar la página y repetir la comprobación de colores, estados y filtros.
15. Detener y reiniciar Java. Las incidencias deben conservar sus estados y mostrar de nuevo sus colores correspondientes.
16. Intentar enviar campos vacíos: se rechaza.
17. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
18. Abrir /api/tickets en el navegador: se obtiene JSON.


11. Crear una incidencia válida: aparece con estado Abierta y tarjeta roja.
12. Intentar enviar campos vacíos: se rechaza.
13. Editar una incidencia: cambiar título, descripción y prioridad; guardar y comprobar que conserva su identificador y estado.
14. Recargar la página y reiniciar Java: los datos editados se conservan.
15. Intentar guardar la edición con título o descripción vacíos: se rechaza.
16. Cambiar estado: se actualiza el contador.
17. Buscar un título y filtrar por estado: se muestran las coincidencias.
18. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
