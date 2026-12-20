import { createServer } from "vite";
import cypress from "cypress";
import fs from "node:fs";
// Evita que un cierre prematuro del ejecutable se confunda con un resultado válido.
let terminado = false;
process.on("exit", () => {
  if (!terminado) {
    process.exitCode = 1;
    console.error("No se confirmó la ejecución de Cypress. Revisa los mensajes anteriores.");
  }
});
const server = await createServer({
  mode: "e2e",
  server: { host: "127.0.0.1", port: 5189, strictPort: true },
});
try {
  await server.listen();
  const result = await cypress.run();
  if (result.failures || result.totalFailed || result.totalPassed < 6)
    throw Error(result.message || "Revisa los casos de Cypress");
  const cobertura = JSON.parse(
    fs.readFileSync("coverage/e2e/coverage-summary.json"),
  ).total;
  if (
    !["lines", "functions", "branches", "statements"].every(
      (k) => cobertura[k].pct > 50,
    )
  )
    throw Error("Cobertura E2E insuficiente");
  terminado = true;
} finally {
  await server.close();
}

