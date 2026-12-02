# Conexión Empresarial — Quiz y encuesta

Página del evento **Conexión Empresarial**, con portada informativa, quiz de 6 preguntas y encuesta de satisfacción.

- **Fecha:** jueves 3 de diciembre de 2026
- **Hora:** 6:30 p. m.
- **Lugar:** Edificio PRANHA EMPRESARIAL

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página completa (estilos, portada, quiz, encuesta y guardado). No necesita dependencias. |
| `hoja-de-respuestas.gs` | Script opcional para guardar cada respuesta en una Google Sheet. |
| `README.md` | Estas instrucciones. |

## Qué incluye la página

1. **Portada del evento** con fecha, hora, lugar, descripción y botones para ir a la encuesta o al quiz.
2. **Redes sociales** de Teclook, Agroup, JP Legal Empresarial y Gabriel Rico Cano.
3. **Quiz de 6 preguntas** de opción múltiple con explicación de cada respuesta.
4. **Encuesta de satisfacción** siempre visible: nombre, celular, correo opcional, calificación con estrellas y sugerencias.
5. **Panel del organizador** para ver las respuestas guardadas en el dispositivo y exportarlas.

## Uso inmediato

1. Abre `index.html` en el navegador (o súbelo a un hosting estático y abre la URL).
2. Responde el quiz y pulsa **Comprobar respuestas** para ver el puntaje y las explicaciones.
3. Completa la **Encuesta de satisfacción** y pulsa **Enviar respuestas y comentarios**.
4. Para ver lo guardado, pulsa **Ver respuestas guardadas** o el enlace **Área del organizador** al final de la página.
5. Al terminar el evento, usa **Exportar todas (CSV)** o **Descargar respuestas (CSV)**.

Cada envío queda guardado **en el dispositivo** (localStorage) y se puede descargar como CSV. Si se configura Google Sheets, también queda una fila en la hoja.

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
6. Copia la **URL normal de la hoja** (la de la barra del navegador) y pégala en `CONFIG.hojaWeb` para habilitar el botón **Abrir hoja de respuestas**.

```js
const CONFIG = {
  hoja: "URL_DEL_WEB_APP",
  hojaWeb: "URL_DE_LA_HOJA",
  correo: "alejandrocardo1001@gmail.com",
  asunto: "Conexión Empresarial | Encuesta"
};
```

La hoja tendrá estas columnas: **Evento, Fecha, Nombre, Celular, Correo, Calificación, Puntaje, Mejora para próximos eventos y Detalle de respuestas**.

> Si cambias el script después de implementarlo, vuelve a **Implementar → Gestionar implementaciones**, edita la implementación y crea una **nueva versión** para que los cambios se apliquen.

### Opción 2: respaldo por correo

Si `CONFIG.hoja` está vacío, el formulario envía los datos a `CONFIG.correo` mediante FormSubmit. La primera vez hay que confirmar la dirección desde el correo que envía FormSubmit (revisar Spam/Promociones).

### Opción 3: archivo local

- Las respuestas quedan en el navegador y se descargan en CSV desde la encuesta o desde el panel del organizador.
- Funciona sin internet y sin configuración.
- Sirve muy bien si el evento se hace en un solo celular, tablet o portátil.

## Prueba rápida antes del evento

1. Abre `index.html` y revisa que la portada muestre **Conexión Empresarial**, la fecha, la hora y **Edificio PRANHA EMPRESARIAL**.
2. Comprueba que los cuatro enlaces de Instagram abran en una pestaña nueva.
3. Responde el quiz y verifica el puntaje y las explicaciones.
4. Envía una encuesta de prueba con tu nombre y celular.
5. Revisa:
   - el mensaje de confirmación,
   - la respuesta en **Ver respuestas guardadas**,
   - la descarga del CSV,
   - y la fila nueva en Google Sheets (si ya está conectada).
6. Borra la respuesta de prueba con **Borrar todo** antes de empezar el evento.
7. Revisa la página en un celular o en una ventana angosta.

## Contenido del quiz

| Bloque | Preguntas | Respuestas correctas |
|---|---|---|
| Contrato laboral vs. prestación de servicios | 1, 2 | B, B |
| Cómo escalar tu empresa y negociar con clientes | 3, 4 | C, B |
| Cómo funciona el flujo de caja | 5, 6 | C, A |
