# Firefox Add-ons · es · 1.2.0

## Nombre

Vista previa de descargas para Google Drive™

## Descripción breve

Haz clic derecho en un enlace de descarga de Google Drive para ver el archivo en otra pestaña sin salir de la página.

## Descripción completa

¿Quieres comprobar un archivo antes de descargarlo? Haz clic derecho en un enlace de descarga compatible con Google Drive™ y elige «Ver en Google Drive». La pestaña actual sigue activa. Cambia a la nueva pestaña cuando quieras ver el archivo.

La extensión crea la dirección de la vista previa en tu navegador. Cuando eliges el comando, el navegador envía a Drive el identificador del archivo y la clave de acceso compartido, si la hay. La extensión no guarda esos datos ni los envía al desarrollador.

El clic normal sigue funcionando como siempre. El comando reconoce enlaces HTTPS de tipo /uc, /download y /open con el identificador del archivo. Ignora las direcciones explícitas de carpetas y vistas previas. Usa /open solo con archivos, ya que ese formato no indica el tipo de elemento.

La vista previa depende del formato del archivo y de tus permisos. Drive puede pedirte que inicies sesión o solicites acceso.

Esta extensión es independiente y no está afiliada a Google. Google Drive es una marca de Google LLC. Su uso está sujeto a las directrices de permisos de Google.

[Política de privacidad](https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/PRIVACY.md#espa%C3%B1ol)

## Propósito único

Abrir la vista previa de un archivo en una nueva pestaña de Google Drive cuando el usuario elige el comando de vista previa en el menú de un enlace de descarga.

## Justificación de contextMenus

El permiso contextMenus añade «Ver en Google Drive» al menú de los enlaces compatibles y proporciona al comando la dirección del enlace elegido. Así, la extensión puede crear la URL de la vista previa sin insertar código en las páginas ni solicitar acceso a los sitios.

## Uso de datos para la revisión

La extensión procesa el enlace elegido en el navegador. A petición del usuario, el navegador abre drive.google.com mediante HTTPS con el identificador del archivo y la clave de acceso compartido, si la hay. La extensión no consulta el historial, no guarda la dirección, no usa telemetría ni ejecuta código remoto. En Firefox, la declaración websiteContent cubre las partes del enlace que se usan para esta navegación. La extensión no lee el contenido del archivo.

## Notas de la versión 1.2.0

La versión 1.2.0 adopta Manifest V3, limita el menú a formatos de enlace de Drive, conserva las claves de acceso compartido e ignora los identificadores inválidos o repetidos. La vista previa se abre en la ventana de origen y la pestaña actual sigue activa. Incluye nuevos iconos y traducciones al portugués de Brasil, inglés y español. La extensión solo solicita el permiso del menú contextual.

## Instrucciones para revisores

1. Con la extensión instalada, abre https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/docs/demo.md en una pestaña normal. La prueba no requiere credenciales.
2. Haz clic derecho en el enlace de descarga del archivo público y elige «Ver en Google Drive». La pestaña de origen debe seguir activa y la nueva debe abrirse a su lado en la misma ventana.
3. Cambia a la pestaña nueva. La dirección inicial de la vista previa es `https://drive.google.com/file/d/ID/view` con el identificador real del archivo. Si hay una clave válida, la URL conserva resourcekey. Drive controla las redirecciones y el acceso.
4. Comprueba el enlace externo. El comando no debe aparecer. Un enlace con dos parámetros id no debe abrir ninguna pestaña, aunque aparezca el comando.

## Pies de las capturas

1. Haz clic derecho en el enlace de descarga y elige «Ver en Google Drive».
2. La nueva pestaña se abre en segundo plano junto a la pestaña actual.
3. Detalle del comando y de la pestaña de vista previa, que puedes consultar cuando quieras.
