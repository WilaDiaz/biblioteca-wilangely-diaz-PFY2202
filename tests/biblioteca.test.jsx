import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { setupServer } from "msw/node";
import { http, graphql, HttpResponse } from "msw";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import { handlers } from "../src/api";
import { crearStore, seleccionar } from "../src/estado";
import { libros, usuarios } from "../src/datos";

const server = setupServer(...handlers);
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
function vista(ruta = "/") {
  render(
    <Provider store={crearStore()}>
      <MemoryRouter
        initialEntries={[ruta]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <App />
      </MemoryRouter>
    </Provider>,
  );
}
const pulsar = async (texto) =>
  fireEvent.click(
    await screen.findByText(texto, { selector: "a,button,label,h2" }),
  );

test("el límite es por género y no altera la colección original", () => {
  expect(libros.filter((l) => l.genero === "Novela")).toHaveLength(11);
  expect(seleccionar(libros, usuarios, "Novela")).toHaveLength(10);
  expect(seleccionar(libros, usuarios, "Todos")).toHaveLength(16);
  expect(seleccionar(libros, usuarios, "Cuento")[1].disponibles).toBe(2);
});
test("cada ejemplar prestado descuenta una copia y se identifican los lectores", () => {
  const obra = seleccionar(libros, usuarios, "Novela")[0];
  expect(obra.prestadas).toBe(2);
  expect(obra.disponibles).toBe(2);
  expect(obra.lectores.map((u) => u.nombre)).toEqual([
    "Camila Rojas",
    "Matías Soto",
  ]);
});
test("el catálogo carga y permite ocultar libros agotados", async () => {
  vista();
  expect(screen.getByRole("status")).toHaveTextContent("Cargando");
  await pulsar("Poesía");
  expect(screen.getByText("0 disponibles")).toBeVisible();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("heading", { name: "Desolación" })).toBeVisible();
});
test("el perfil enlaza ISBN, autor y fechas de las dos fuentes", async () => {
  vista();
  await pulsar("Novela");
  fireEvent.click(
    within(screen.getAllByRole("article")[0]).getByText("Camila Rojas"),
  );
  expect(screen.getByText("02/12/2026")).toBeVisible();
  expect(screen.getByText("16/12/2026")).toBeVisible();
  expect(screen.getByText("ISBN 9789560001009")).toBeVisible();
  expect(screen.getAllByRole("article")).toHaveLength(2);
  await pulsar("Catálogo");
  expect(screen.getAllByRole("article")).toHaveLength(10);
});
test("directorio y lector sin préstamos", async () => {
  vista("/usuarios");
  await pulsar("Diego Pérez");
  expect(screen.getByText("Sin préstamos activos.")).toBeVisible();
  await pulsar(/Todos los usuarios/);
  expect(screen.getAllByRole("link", { name: /préstamo/ })).toHaveLength(6);
});
test("lector inexistente", async () => {
  vista("/usuarios/999");
  expect(await screen.findByText("Usuario no encontrado")).toBeVisible();
});
test("ruta inválida permite volver al inicio", async () => {
  vista("/otra");
  await pulsar(/Página no encontrada/);
  expect(screen.getByText("16 títulos")).toBeVisible();
});
test("recuperación tras un error REST", async () => {
  server.use(
    http.get("*/api/libros", () => new HttpResponse(null, { status: 503 }), {
      once: true,
    }),
  );
  vista();
  await pulsar("Reintentar");
  expect(await screen.findByText("16 títulos")).toBeVisible();
});
test("un error GraphQL evita mostrar información parcial", async () => {
  server.use(
    graphql.query("Lectores", () =>
      HttpResponse.json({ errors: [{ message: "Fallo" }] }),
    ),
  );
  vista();
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "No se pudo cargar",
  );
});
