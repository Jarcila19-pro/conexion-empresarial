# Conexión Empresarial — Página del evento

Página del evento **Conexión Empresarial**, con portada a pantalla completa, quiz de 6 preguntas y encuesta de satisfacción.

- **Fecha:** jueves 3 de diciembre de 2026
- **Hora:** 6:30 p. m.
- **Lugar:** Edificio PRANHA EMPRESARIAL
- **Página publicada:** https://jarcila19-pro.github.io/conexion-empresarial/

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página pública: portada, quiz, encuesta y envío de respuestas. |
| `hoja-de-respuestas.gs` | Script de Google Apps Script que guarda cada respuesta en la hoja. |
| `README.md` | Estas instrucciones. |

## Qué incluye la página

1. **Portada a pantalla completa** con fecha, hora, lugar, descripción y botones para ir a la encuesta o al quiz.
2. **Redes sociales** de Teclook, Agroup, JP Legal Empresarial y Gabriel Rico Cano.
3. **Quiz de 6 preguntas** de opción múltiple con explicación de cada respuesta.
4. **Encuesta de satisfacción**: nombre, celular, correo opcional, calificación con estrellas y sugerencias.
5. **Envío directo a Google Sheets**. No hay panel de administración en la página.

La página pública no muestra tablas de respuestas, botones de descarga ni accesos de administración.

## Cómo ver las respuestas

Todas las respuestas quedan en la hoja de Google:

**Conexión Empresarial · Respuestas**

Ábrela desde tu Google Drive o desde el acceso directo que ya tienes. Desde ahí puedes:

- ver todas las respuestas de todos los dispositivos,
- filtrar y ordenar,
- y descargar la hoja como Excel, CSV o PDF.

## Redes sociales

| Marca | Enlace |
|---|---|
| Teclook | https://www.instagram.com/teclook__/ |
| Agroup | https://www.instagram.com/agroup.colombia/ |
| JP Legal Empresarial | https://www.instagram.com/jplegalempresarial |
| Gabriel Rico Cano | https://www.instagram.com/soy_gabrielrico/ |

## Google Sheets

La página ya está conectada al Web App de Apps Script. La configuración está en `index.html`:

```js
const CONFIG = {
  hoja: "URL_DEL_WEB_APP",
  correo: "alejandrocardo1001@gmail.com",
  asunto: "Conexión Empresarial | Encuesta"
};
```

Cada envío agrega una fila con:

**Evento, Fecha, Nombre, Celular, Correo, Calificación, Puntaje, Mejora para próximos eventos y Detalle de respuestas.**

El detalle incluye únicamente las preguntas del quiz que la persona respondió.

### Si necesitas volver a implementar el script

1. Abre la hoja **Conexión Empresarial · Respuestas**.
2. Ve a **Extensiones → Apps Script**.
3. Pega el contenido de `hoja-de-respuestas.gs` y guarda.
4. **Implementar → Gestionar implementaciones**.
5. Edita la implementación y crea una **nueva versión**.
6. Asegúrate de que sea **Aplicación web**, ejecutar como **Yo** y acceso **Cualquier persona**.

## Respaldo por correo

Si `CONFIG.hoja` quedara vacío, el formulario enviaría los datos a `CONFIG.correo` mediante FormSubmit. La primera vez hay que confirmar la dirección desde el correo que envía FormSubmit (revisar Spam/Promociones).

## Prueba rápida antes del evento

1. Abre la página publicada y revisa que la portada ocupe la primera pantalla, con **Conexión Empresarial**, la fecha, la hora y **Edificio PRANHA EMPRESARIAL**.
2. Comprueba que los cuatro enlaces de Instagram abran en una pestaña nueva.
3. Verifica que la página no muestre botones de descarga ni panel de administración.
4. Responde el quiz y comprueba el puntaje y las explicaciones.
5. Selecciona 5 estrellas y confirma que se rellenen las 5.
6. Envía una encuesta de prueba con tu nombre y celular.
7. Revisa que la fila aparezca en la hoja de Google.
8. Borra las filas de prueba antes de empezar el evento.
9. Revisa la página en un celular o en una ventana angosta.

## Contenido del quiz

| Bloque | Preguntas | Respuestas correctas |
|---|---|---|
| Contrato laboral vs. prestación de servicios | 1, 2 | B, B |
| Cómo escalar tu empresa y negociar con clientes | 3, 4 | C, B |
| Cómo funciona el flujo de caja | 5, 6 | C, A |
