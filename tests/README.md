# Pruebas manuales
Con el servidor iniciado:
1. Comprobar que la aplicación inicia en modo claro e indica el modo activo.
2. Activar el modo oscuro: la página, paneles, campos, controles y textos cambian a una combinación oscura legible y el control indica el nuevo modo.
3. Recargar la aplicación: se mantiene el modo oscuro seleccionado.
4. Volver al modo claro y recargar: se mantiene el modo claro seleccionado.
5. Crear una incidencia válida: aparece con estado Abierta.
6. Intentar enviar campos vacíos: se rechaza.
7. Cambiar estado: se actualiza el contador.
8. Buscar un título y filtrar por estado: se muestran las coincidencias.
9. Reiniciar Java: se conservan los datos.
10. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
11. Abrir /api/tickets en el navegador: se obtiene JSON.
