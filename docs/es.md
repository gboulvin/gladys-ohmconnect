# OhmConnect

Muestra en Gladys si una **OhmHour** (evento de respuesta a la demanda) de [OhmConnect](https://www.ohmconnect.com) está activa. El servicio está disponible en Estados Unidos y se usa a través de la nube.

## Instalación

1. En Gladys, abre **Integraciones** y luego la tienda de integraciones externas.
2. Busca **OhmConnect** y haz clic en **Instalar**.
3. Espera a que arranque el contenedor: la integración aparece en la lista.

## Configuración

Abre la pestaña **Configuración** e introduce tu **ID de OhmConnect** (en los ajustes de tu cuenta OhmConnect, en el enlace de verificación de OhmHour, como en la [documentación de Home Assistant](https://www.home-assistant.io/integrations/ohmconnect/)). Puedes cambiar el intervalo de actualización (5 minutos por defecto, mínimo 1 minuto). **Probar la conexión** comprueba el ID.

## Uso

El dispositivo **OhmHour** tiene una característica de solo lectura: 1 durante una OhmHour, 0 si no. Añádelo a un panel o úsalo en tus escenas.

## Escenas y paneles

- **Disparadores**: _OhmHour iniciada_ y _OhmHour terminada_, con la hora como variable.
- **Acción**: _Comprobar OhmHour ahora_ lee OhmConnect y devuelve si hay una OhmHour activa (`active`).
- **Widget**: _Estado de la OhmHour_ muestra el indicador en directo y un botón de actualización.

## Ayuda

¿Una pregunta o un problema? Pregunta en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abre un issue en el [repositorio de GitHub](https://github.com/gboulvin/gladys-ohmconnect/issues).
