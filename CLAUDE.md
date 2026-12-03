# La web de Bel

La carpeta `web-bel/` es www.bel.community. Lo que se sube a `main` queda publicado en un minuto, sin revisión.

- **Antes de cambiar algo:** `git pull`. Otras personas también editan estos archivos.
- **Antes de subir:** mirá la página en tu computadora.
- **Página nueva:** `web-bel/academias.html` se ve en `www.bel.community/academias.html`. Lleva
  `<script src="bel.js"></script>` al final del `<body>`, antes de sus otros scripts: trae las cookies, la medición y los formularios.
- El repo es público: nunca subas claves ni datos de personas.

## Formularios

Todo formulario se guarda en la base de datos y avisa en un canal de Slack. Para crear uno alcanza con el HTML:

```html
<form data-form="Academias" data-slack="#web-academias">
  <label>Tu nombre <input name="Nombre" required></label>
  <label>Tu email <input name="Email" type="email" required></label>
  <label><input type="checkbox" required> Acepto que Bel use estos datos para contactarme</label>
  <button type="submit">Enviar</button>
  <p class="f-err" hidden>Revisa los campos marcados.</p>
  <p class="f-err f-fail" hidden>No pudimos enviarlo. Prueba de nuevo.</p>
  <p class="f-ok" hidden>¡Listo! Te escribimos pronto.</p>
</form>
```

- `data-form`: el nombre del formulario, como se lee en Slack.
- `data-slack`: el canal. Puede ser `#b2b` o uno que empiece con `#web-`.
- `name` de cada campo: la pregunta, como se lee en Slack. Un campo sin `name` no se guarda.
- Un campo con error recibe la clase `bad`, y el formulario enviado, la clase `sent`. Dales estilo en la página.

**Canal nuevo:** crealo en Slack e invitá al bot desde ahí con `/invite @Bel Notifications`. Si falta, el aviso llega a
`#b2b` y dice qué corregir.

El envío solo funciona en www.bel.community, no en tu computadora ni en github.io.
