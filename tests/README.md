# Pruebas manuales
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
