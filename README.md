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

Cada confirmación se envía a la vez por dos servicios:

1. **Formspree** (formulario "Cumple Gonso 40", endpoint `https://formspree.io/f/xkjbkono`):
   aviso por correo a **garciamartinezelena1@gmail.com**. Activo y probado.
   En formspree.io > Cumple Gonso 40 > Submissions se ven todas las respuestas y se pueden
   exportar a Excel/CSV con el botón **Export**. Plan gratuito: 50 envíos al mes entre todos los formularios de la cuenta.
2. **FormSubmit**: aviso por correo a **varioslvm@gmail.com**.
   Necesita activarse una vez: en varioslvm@gmail.com hay un correo de FormSubmit con el botón
   **Activate Form** (mirar también en spam). A partir de ahí llegan todos los avisos.

Se configuran en estas líneas de `index.html`:

```js
const FORMSPREE = "https://formspree.io/f/xkjbkono";
const EMAIL_TO  = "varioslvm@gmail.com";
```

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
