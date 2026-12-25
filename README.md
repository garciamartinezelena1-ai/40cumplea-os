# Gonso cumple 40

Web de invitación y confirmación de asistencia para el cumpleaños de Gonso
(6 de febrero de 2027, Restaurante La Hidro 1910).

## Archivos

- `index.html`: la web final (versión minimal). Es un único archivo, sin dependencias.
- `apps-script.gs`: script opcional para guardar las respuestas en una Hoja de Google.
- `versiones/`: las otras propuestas de diseño (cielo, cómic y entrada), por si se quieren consultar.

## Publicar con GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio nuevo.
2. En el repositorio: Settings > Pages > Build and deployment.
3. En Source elige "Deploy from a branch", la rama `main` y la carpeta `/ (root)`. Guarda.
4. En un minuto la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## A dónde llegan las respuestas

### Por correo (activo)

Cada confirmación se envía a **varioslvm@gmail.com** mediante [FormSubmit](https://formsubmit.co) (gratis, sin cuentas).
El correo se cambia en esta línea de `index.html`:

```js
const EMAIL_TO = "varioslvm@gmail.com";
```

**Activación (una sola vez):** la primera vez que alguien envíe el formulario desde la web publicada,
FormSubmit mandará a varioslvm@gmail.com un correo con el botón "Activate Form". Hay que pulsarlo.
A partir de ahí llegan todas las confirmaciones. Lo ideal es hacer una prueba antes de compartir el enlace
(y revisar la carpeta de spam la primera vez). Esa primera respuesta de prueba no se reenvía: vuelve a enviarla después de activar.

### Lista en una Hoja de Google / Excel (opcional)

Sigue los pasos de `apps-script.gs` (ya tiene puesto varioslvm@gmail.com para los avisos) y pega la URL `/exec` en:

```js
const SHEET_URL = "";
```

Cada respuesta se añade como fila y hay una pestaña de resumen con los totales. Se descarga como Excel en
Archivo > Descargar > Microsoft Excel (.xlsx). Si usas la hoja, puedes vaciar `EMAIL_TO` para no recibir correos duplicados.

### WhatsApp (opcional)

```js
const WHATSAPP = "34600111222";
```

Todo esto funciona con la web publicada (GitHub Pages), no en la vista previa de claude.ai.
