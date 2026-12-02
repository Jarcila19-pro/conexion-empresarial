# Conexión Empresarial — Página y panel del organizador

Página del evento **Conexión Empresarial**, con portada a pantalla completa, quiz de 6 preguntas y encuesta de satisfacción.

- **Fecha:** jueves 3 de diciembre de 2026
- **Hora:** 6:30 p. m.
- **Lugar:** Edificio PRANHA EMPRESARIAL

## Enlaces

| Página | URL |
|---|---|
| Página pública | https://jarcila19-pro.github.io/conexion-empresarial/ |
| Panel del organizador | https://jarcila19-pro.github.io/conexion-empresarial/admin.html |

El panel pide el código **`conexion2026`**. Es una barrera de privacidad, no seguridad real: el código está en el código fuente de la página.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página pública: portada, quiz, encuesta y envío de respuestas. |
| `admin.html` | Panel privado del organizador: tabla local, CSV y borrado. |
| `hoja-de-respuestas.gs` | Script opcional para guardar cada respuesta en una Google Sheet. |
| `README.md` | Estas instrucciones. |

## Página pública

1. **Portada a pantalla completa** con fecha, hora, lugar, descripción y botones para ir a la encuesta o al quiz.
2. **Redes sociales** de Teclook, Agroup, JP Legal Empresarial y Gabriel Rico Cano.
3. **Quiz de 6 preguntas** de opción múltiple con explicación de cada respuesta.
4. **Encuesta de satisfacción**: nombre, celular, correo opcional, calificación con estrellas y sugerencias.

La página pública **no muestra** botones de descarga, tablas de respuestas ni accesos de administración.

Cada envío queda guardado en el dispositivo (localStorage) y, si está configurado, también se envía a Google Sheets o al correo de respaldo.

## Panel del organizador

Se entra directamente por `/admin.html`; no hay enlace desde la página pública.

- Pide el código **`conexion2026`**.
- Muestra las respuestas guardadas **en ese dispositivo**.
- Permite exportar todo a CSV, actualizar la tabla, borrar todo y cerrar sesión.
- Cuando configures la hoja, aparece el botón **Abrir hoja de respuestas**.

> La tabla del panel es local: si el evento se hace en varios celulares o computadores, cada uno tendrá sus propias respuestas locales. Para verlas todas juntas, usa Google Sheets.

## Redes sociales

| Marca | Enlace |
|---|---|
| Teclook | https://www.instagram.com/teclook__/ |
| Agroup | https://www.instagram.com/agroup.campo |
| JP Legal Empresarial | https://www.instagram.com/jplegalempresarial |
| Gabriel Rico Cano | https://www.instagram.com/soy_gabrielrico/ |

## Guardado de respuestas

### Opción 1: Google Sheets (recomendada)

Permite ver todas las respuestas en un solo lugar, compartirlas y descargarlas como Excel, CSV o PDF.

1. Crea una hoja en https://sheets.new. Ponle un nombre como **Conexión Empresarial · Respuestas**.
2. En la hoja: **Extensiones → Apps Script**.
3. Borra el contenido y pega el archivo `hoja-de-respuestas.gs`. Guarda.
4. **Implementar → Nueva implementación → Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Autoriza los permisos.
5. Copia la **URL de la aplicación web** y pégala en `CONFIG.hoja` dentro de `index.html`.
6. Copia la **URL normal de la hoja** (la de la barra del navegador) y pégala en `CONFIG.hojaWeb` dentro de `admin.html`.

En `index.html`:

```js
const CONFIG = {
  hoja: "URL_DEL_WEB_APP",
  correo: "alejandrocardo1001@gmail.com",
  asunto: "Conexión Empresarial | Encuesta"
};
```

En `admin.html`:

```js
const CONFIG = {
  codigo: "conexion2026",
  hojaWeb: "URL_DE_LA_HOJA"
};
```

La hoja tendrá estas columnas: **Evento, Fecha, Nombre, Celular, Correo, Calificación, Puntaje, Mejora para próximos eventos y Detalle de respuestas**.

> Si cambias el script después de implementarlo, vuelve a **Implementar → Gestionar implementaciones**, edita la implementación y crea una **nueva versión** para que los cambios se apliquen.

### Opción 2: respaldo por correo

Si `CONFIG.hoja` está vacío, el formulario envía los datos a `CONFIG.correo` mediante FormSubmit. La primera vez hay que confirmar la dirección desde el correo que envía FormSubmit (revisar Spam/Promociones).

### Opción 3: archivo local

- Las respuestas quedan en el navegador y se descargan en CSV desde `admin.html`.
- Funciona sin internet y sin configuración.
- Sirve si el evento se hace en un solo celular, tablet o portátil.

## Prueba rápida antes del evento

1. Abre la página pública y revisa que la portada ocupe la primera pantalla, con **Conexión Empresarial**, la fecha, la hora y **Edificio PRANHA EMPRESARIAL**.
2. Comprueba que los cuatro enlaces de Instagram abran en una pestaña nueva.
3. Verifica que la página pública no muestre botones de descarga ni el panel del organizador.
4. Responde el quiz y comprueba el puntaje y las explicaciones.
5. Envía una encuesta de prueba con tu nombre y celular.
6. Abre `/admin.html`, ingresa `conexion2026` y revisa la respuesta.
7. Prueba el CSV, el botón de borrar y el cierre de sesión.
8. Borra la respuesta de prueba antes de empezar el evento.
9. Revisa la página en un celular o en una ventana angosta.

## Contenido del quiz

| Bloque | Preguntas | Respuestas correctas |
|---|---|---|
| Contrato laboral vs. prestación de servicios | 1, 2 | B, B |
| Cómo escalar tu empresa y negociar con clientes | 3, 4 | C, B |
| Cómo funciona el flujo de caja | 5, 6 | C, A |
