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
