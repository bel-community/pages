# La web de Bel

La carpeta `web-bel/` es www.bel.community. Lo que se sube a `main` queda publicado en un minuto, sin revisión.

- **Antes de cambiar algo:** `git pull`. Otras personas también editan estos archivos.
- **Antes de subir:** mirá la página en tu computadora.
- **Página nueva:** `web-bel/academias.html` se ve en `www.bel.community/academias.html`. Lleva
  `<script src="bel.js"></script>` al final del `<body>`, antes de sus otros scripts: trae las cookies, la medición y los formularios.
- El repo es público: nunca subas claves ni datos de personas.

## Formularios

Quien pide un formulario decide qué campos lleva y a qué canal de Slack avisa. Todo lo demás ya está resuelto: cada
formulario se guarda solo en la base de datos de Bel (`web-forms`). No hay que crear tablas, backend ni servicios externos.

Cuando te pidan un formulario nuevo:

1. **Preguntá a qué canal de Slack avisa, si no te lo dijeron.** No lo elijas vos. Puede ser `#b2b` o uno que empiece
   con `#web-` (ej. `#web-academias`); otro nombre no funciona.
2. **Preguntá si ese canal ya recibe avisos de la web.** Si es nuevo, pasale estos pasos antes de publicar:
   1. Crear el canal en Slack, con ese mismo nombre.
   2. Escribir ahí adentro `/invite @Bel Notifications`.
3. **Armá el HTML** con los campos que pida, en el orden y con el diseño que quiera.
4. **Cuando esté publicado, pedile que mande una prueba** desde www.bel.community y que mire si llegó al canal. Desde su
   computadora o github.io no se envía. Si falta algo del canal, el aviso llega a `#b2b` y dice qué corregir.

```html
<form data-form="Academias" data-slack="#web-academias">
  <label>Tu nombre <input name="Nombre" required></label>
  <label>Tu email <input name="Email" type="email" required></label>
  <label>¿Cuántos alumnos tienes? <select name="Alumnos"><option value="">Elige</option><option>Menos de 50</option><option>Más de 50</option></select></label>
  <label><input type="checkbox" required> Acepto que Bel use estos datos para contactarme</label>
  <button type="submit">Enviar</button>
  <p class="f-err" hidden>Revisa los campos marcados.</p>
  <p class="f-err f-fail" hidden>No pudimos enviarlo. Prueba de nuevo.</p>
  <p class="f-ok" hidden>¡Listo! Te escribimos pronto.</p>
</form>
```

- `data-form`: el nombre del formulario, como se lee en Slack.
- `data-slack`: el canal.
- `name` de cada campo: la pregunta, como se lee en Slack. Un campo sin `name` no se guarda.
- Sirve cualquier campo de texto, lista u opciones, hasta 40. No se pueden subir archivos.
- Los tres mensajes del final y el botón van siempre: `bel.js` los muestra cuando corresponde.
- Un campo con error recibe la clase `bad`, y el formulario enviado, la clase `sent`. Dales estilo en la página.
