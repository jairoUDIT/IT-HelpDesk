# Pruebas manuales
Issue #22: crear una incidencia en cada estado y alternar repetidamente entre tema claro y oscuro. Comprobar que Abierta conserva el tono rojo, En curso el amarillo y Resuelta el verde, con fondos, bordes y texto de título, descripción y prioridad legibles en ambos temas. Verificar también el contenido del formulario de edición y que buscar, filtrar y recargar no cambian la correspondencia del estado y sus colores.

Con el servidor iniciado:
1. Borrar los datos del sitio o eliminar `it-helpdesk-theme` de `localStorage` y recargar: la aplicación inicia en modo claro, muestra «Modo claro activo» y el botón ofrece activar el modo oscuro.
2. Crear una incidencia de prueba para tener contenido tanto en el formulario como en la lista.
3. Alternar repetidamente entre los dos modos. Comprobar en cada cambio el tema activo, el texto del botón y `aria-pressed`; revisar la legibilidad del formulario, campos, botones, paneles, contadores y datos de la incidencia.
4. Seleccionar el modo oscuro y recargar: se mantiene el tema oscuro, el control refleja el modo activo y la incidencia sigue visible y legible.
5. Cambiar al modo claro y recargar: se mantiene el tema claro y la incidencia sigue visible y legible.
6. Intentar enviar campos vacíos: se rechaza.
7. Cambiar estado: se actualiza el contador.
8. Buscar un título y filtrar por estado: se muestran las coincidencias.
9. Reiniciar Java: se conservan los datos.
10. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
11. Abrir /api/tickets en el navegador: se obtiene JSON.

13. Crear una incidencia válida: aparece con estado Abierta y muestra «Incidencia registrada.».
14. Intentar enviar campos vacíos: se rechaza.
15. Cambiar estado: se actualiza el contador y muestra «Estado actualizado.».
16. Buscar un título y filtrar por estado: se muestran las coincidencias.
17. Reiniciar Java: se conservan los datos.
18. Cancelar la confirmación de eliminación: la incidencia permanece y no se muestra el mensaje de eliminación.
19. Confirmar la eliminación: la incidencia desaparece y muestra «Incidencia eliminada.»; no vuelve tras reiniciar.
20. Abrir /api/tickets en el navegador: se obtiene JSON.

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
