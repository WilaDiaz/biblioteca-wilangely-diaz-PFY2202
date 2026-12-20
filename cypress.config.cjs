const { defineConfig } = require("cypress");
const { createCoverageMap } = require("istanbul-lib-coverage");
const { createContext } = require("istanbul-lib-report");
const reports = require("istanbul-reports");
const fs = require("node:fs");
module.exports = defineConfig({
  screenshotsFolder: "evidencias/cypress",
  trashAssetsBeforeRuns: true,
  allowCypressEnv: false,
  e2e: {
    supportFile: false,
    baseUrl: "http://127.0.0.1:5189",
    setupNodeEvents(on) {
      const mapa = createCoverageMap({});
      on("task", {
        medir(datos) {
          if (!datos)
            throw Error("Falta instrumentación. Ejecuta npm run e2e.");
          mapa.merge(datos);
          return null;
        },
      });
      on("after:run", (resultado) => {
        const resumen = mapa.getCoverageSummary().toJSON();
        const ctx = createContext({ dir: "coverage/e2e", coverageMap: mapa });
        for (const tipo of ["html", "text", "json-summary"])
          reports.create(tipo).execute(ctx);
        const lineas = [
          "Cypress | Lecturas para Todos",
          resultado.startedTestsAt,
          ...resultado.runs.flatMap((r) =>
            r.tests.map((t) => t.state + " · " + t.title.join(" / ")),
          ),
          "Aprobadas: " + resultado.totalPassed + " de " + resultado.totalTests,
          ...["lines", "statements", "functions", "branches"].map(
            (k) => k + ": " + resumen[k].pct + "%",
          ),
        ];
        fs.mkdirSync("evidencias", { recursive: true });
        fs.writeFileSync("evidencias/cypress.txt", lineas.join("\n"));
        console.log(lineas.join("\n"));
      });
    },
  },
});
