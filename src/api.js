import { graphql, http, HttpResponse } from "msw";
import { libros, usuarios } from "./datos";

export const handlers = [
  http.get("*/api/libros", () => HttpResponse.json(libros)),
  graphql.query("Lectores", () => HttpResponse.json({ data: { usuarios } })),
];
export const consulta =
  "query Lectores { usuarios { id nombre prestamos { libro inicio devolucion } } }";
export async function consultar() {
  // El HTML autónomo funciona sin servidor. En HTTP se usan ambas APIs.
  if (location.protocol === "file:") return { libros, usuarios };
  const [rest, gql] = await Promise.all([
    fetch(new URL("./api/libros", location.href)),
    fetch(new URL("./graphql", location.href), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: consulta }),
    }),
  ]);
  if (!rest.ok || !gql.ok) throw Error("Error de conexión");
  const respuesta = await gql.json();
  if (respuesta.errors) throw Error("Error GraphQL");
  return { libros: await rest.json(), usuarios: respuesta.data.usuarios };
}
