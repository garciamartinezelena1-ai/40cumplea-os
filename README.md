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

## Configurar a dónde llegan las respuestas

Al principio del script de `index.html` hay dos líneas:

```js
const SHEET_URL = "";
const WHATSAPP  = "";
```

- `WHATSAPP`: tu número con prefijo y sin "+" ni espacios, por ejemplo `"34600111222"`.
  Al enviar, se abre WhatsApp con la respuesta ya escrita dirigida a ese número.
  Si se deja vacío, el invitado elige a quién mandarlo.
- `SHEET_URL`: la dirección de la Web App de Google Apps Script (termina en `/exec`).
  Cada respuesta se guarda como una fila en la hoja. Instrucciones dentro de `apps-script.gs`.

Se pueden usar las dos a la vez.
