# hAIr Assistant

Asistente capilar para conocer el cabello, organizar rutinas, leer ingredientes y estudiar peluquería. Los datos (ficha, fotos, productos, chat e historial) se guardan en el navegador.

## Licencia

Las claves las emite el **Generador de Claves Photo & Shop 1.3.0** (producto `hAIr Assistant`, prefijo `HA-`, contexto `HALIC1`, ediciones Tienda, Pro y Prueba).

1. Abre el generador actualizado. Si la bóveda no tiene el par de hAIr Assistant, lo crea y conviene exportar una copia `.pgkeys`.
2. En Ajustes, exporta solo la **clave pública** de hAIr Assistant.
3. En la app, Mi perfil, copia el ID de este dispositivo y pega el `.pem`.
4. Genera la clave con ese ID y pégala en «Activar».

La clave privada no está en este repositorio ni en la aplicación. Sin el `.pem` de tu bóveda, una clave no se puede dar por válida.

## Asistente

Las consultas de texto y la lectura de fotos usan el servicio de IA del entorno cuando está configurado. Si no lo está, la app lo dice y no inventa el resultado. La base de ingredientes y la academia funcionan sin esa conexión.
