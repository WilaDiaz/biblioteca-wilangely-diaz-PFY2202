import { readFileSync, writeFileSync } from "node:fs";
const leer = (p) => readFileSync("dist/" + p, "utf8");
const html = leer("index.html")
  .replace(
    /<link [^>]*href="([^"]+.css)"[^>]*>/,
    (_, ruta) => "<style>" + leer(ruta) + "</style>",
  )
  .replace(
    /<script [^>]*src="([^"]+.js)"[^>]*><\/script>/,
    (_, ruta) =>
      '<script type="module">' +
      leer(ruta).replace(/<\/script/gi, "<\\/script") +
      "</script>",
  );
writeFileSync("Wilangely_Diaz_PFY2202_HTML_Semana1.html", html);
