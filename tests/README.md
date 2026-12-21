# Pruebas manuales
Con el servidor iniciado:
1. Crear tres incidencias con títulos fáciles de distinguir. Cada una debe aparecer con estado `Abierta` y tarjeta roja.
2. Cambiar la primera a `En curso` y la segunda a `Resuelta`. Comprobar que sus tarjetas pasan a amarillo y verde, respectivamente, y que la tercera sigue roja. El estado debe seguir identificándose por su texto y los contadores deben actualizarse.
3. Filtrar por cada estado. Debe aparecer solo la incidencia correspondiente y conservar el color asociado a ese estado.
4. Quitar el filtro y buscar cada título. La incidencia encontrada debe conservar su color; probar también una búsqueda junto con un filtro de estado.
5. Recargar la página y repetir la comprobación de colores, estados y filtros.
6. Detener y reiniciar Java. Las incidencias deben conservar sus estados y mostrar de nuevo sus colores correspondientes.
7. Intentar enviar campos vacíos: se rechaza.
8. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
9. Abrir /api/tickets en el navegador: se obtiene JSON.
