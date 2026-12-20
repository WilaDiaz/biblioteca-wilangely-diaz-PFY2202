import React, { useEffect, useState } from "react";
import { Link, NavLink, Routes, Route, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { cargar, filtrar, seleccionar } from "./estado";

const usarDatos = () => useSelector((s) => s.biblioteca);
const fecha = (s) => s.split("-").reverse().join("/");
const clases = "mx-auto w-full max-w-6xl px-5 sm:px-9";
function Portada({ libro }) {
  return (
    <div className={"tapa t" + (libro.id % 6)} aria-hidden="true">
      <span>{libro.titulo}</span>
      <i />
      <small>{libro.autor}</small>
    </div>
  );
}
function Ficha({ libro: l }) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5">
      <div className="flex gap-5">
        <Portada libro={l} />
        <div className="min-w-0">
          <span className="etiqueta">{l.genero}</span>
          <h2 className="mt-1 text-xl leading-tight">{l.titulo}</h2>
          <p className="mt-1 text-sm">{l.autor}</p>
          <p className="mt-2 text-xs text-stone-600">ISBN {l.isbn}</p>
        </div>
      </div>
      <div className="my-4 flex flex-wrap items-center gap-3 border-y border-stone-100 py-3 text-sm">
        <b className={l.disponibles ? "disponible" : "agotado"}>
          {l.disponibles} disponibles
        </b>
        <span>
          {l.prestadas} {l.prestadas === 1 ? "prestada" : "prestadas"}
        </span>
      </div>
      <div className="text-sm">
        <span className="mr-2 text-stone-600">En préstamo a</span>
        {l.lectores.length
          ? l.lectores.map((u) => (
              <Link
                className="enlace mr-3 inline-block"
                key={u.id}
                to={"/usuarios/" + u.id}
              >
                {u.nombre}
              </Link>
            ))
          : "Nadie"}
      </div>
    </article>
  );
}

function Catalogo() {
  const { libros, usuarios, genero } = usarDatos();
  const dispatch = useDispatch();
  const [solo, setSolo] = useState(false);
  const lista = seleccionar(libros, usuarios, genero).filter(
    (l) => !solo || l.disponibles > 0,
  );
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex flex-wrap gap-2" aria-label="Géneros">
          {["Todos", ...new Set(libros.map((l) => l.genero))].map((g) => (
            <button
              key={g}
              aria-pressed={g === genero}
              onClick={() => dispatch(filtrar(g))}
            >
              {g}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            className="h-4 w-4 accent-teal-900"
            type="checkbox"
            checked={solo}
            onChange={(e) => setSolo(e.target.checked)}
          />
          Solo disponibles
        </label>
      </div>
      <div className="mb-4 flex flex-wrap justify-between gap-2 text-sm text-stone-600">
        <span role="status">
          {lista.length} {lista.length === 1 ? "título" : "títulos"}
        </span>
        <span>Máximo 10 títulos por género</span>
      </div>
      <section className="grid gap-4 md:grid-cols-2">
        {lista.map((l) => (
          <Ficha key={l.id} libro={l} />
        ))}
      </section>
    </>
  );
}

function Usuarios() {
  const { usuarios } = usarDatos();
  return (
    <section className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {usuarios.map((u) => (
        <Link className="persona" key={u.id} to={"/usuarios/" + u.id}>
          <span className="inicial">{u.nombre[0]}</span>
          <div>
            <h2 className="text-xl">{u.nombre}</h2>
            <span className="text-sm">
              {u.prestamos.length}{" "}
              {u.prestamos.length === 1 ? "préstamo" : "préstamos"}
            </span>
          </div>
          <span className="ml-auto">↗</span>
        </Link>
      ))}
    </section>
  );
}
function Perfil() {
  const { usuarios, libros } = usarDatos();
  const { id } = useParams();
  const u = usuarios.find((p) => String(p.id) === id);
  return (
    <section className="mt-6">
      <Link className="enlace" to="/usuarios">
        ← Todos los usuarios
      </Link>
      <h2 className="my-5 text-3xl">{u?.nombre || "Usuario no encontrado"}</h2>
      {u?.prestamos.length === 0 && <p>Sin préstamos activos.</p>}
      {u?.prestamos.map((p) => {
        const l = libros.find((b) => b.id === p.libro);
        return (
          <article
            key={l.id}
            className="mb-4 flex flex-wrap items-center gap-5 rounded-2xl border bg-white p-6"
          >
            <Portada libro={l} />
            <div className="mr-auto">
              <h3 className="text-2xl">{l.titulo}</h3>
              <p>{l.autor}</p>
              <p className="mt-2 text-sm">ISBN {l.isbn}</p>
            </div>
            <dl className="grid grid-cols-2 gap-5 sm:gap-12">
              <div>
                <dt>Préstamo</dt>
                <dd>{fecha(p.inicio)}</dd>
              </div>
              <div>
                <dt>Devolución prevista</dt>
                <dd>{fecha(p.devolucion)}</dd>
              </div>
            </dl>
          </article>
        );
      })}
    </section>
  );
}
function Encabezado({ lectores = false }) {
  return (
    <div className="hero">
      <div>
        <p className="etiqueta">Biblioteca · Consulta de préstamos</p>
        <h1 className="my-2 text-4xl sm:text-5xl">
          {lectores ? "Usuarios" : "Catálogo de libros"}
        </h1>
        <p>
          {lectores
            ? "Revisa los libros y las fechas de devolución de cada lector."
            : "Explora la colección y consulta quién tiene cada ejemplar."}
        </p>
      </div>
      <div className="lomos" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
export default function App() {
  const { estado } = usarDatos();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(cargar());
  }, [dispatch]);
  return (
    <>
      <header className="border-b border-stone-200 bg-white">
        <div
          className={
            clases + " flex flex-wrap items-center justify-between gap-3 py-5"
          }
        >
          <Link to="/" className="marca">
            <svg width="31" height="28" viewBox="0 0 32 28" aria-hidden="true">
              <path fill="#c75c39" d="M1 2Q10 1 15 6V27Q9 22 1 23Z" />
              <path fill="#19564c" d="M31 2Q22 1 17 6V27Q23 22 31 23Z" />
            </svg>
            Lecturas para Todos
          </Link>
          <nav className="flex gap-5">
            <NavLink to="/">Catálogo</NavLink>
            <NavLink to="/usuarios">Usuarios</NavLink>
          </nav>
        </div>
      </header>
      <main className={clases + " py-7"}>
        {estado === "error" ? (
          <div role="alert">
            No se pudo cargar la biblioteca.{" "}
            <button onClick={() => dispatch(cargar())}>Reintentar</button>
          </div>
        ) : estado !== "listo" ? (
          <p role="status">Cargando colección…</p>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Encabezado />
                  <Catalogo />
                </>
              }
            />
            <Route
              path="/usuarios"
              element={
                <>
                  <Encabezado lectores />
                  <Usuarios />
                </>
              }
            />
            <Route
              path="/usuarios/:id"
              element={
                <>
                  <Encabezado lectores />
                  <Perfil />
                </>
              }
            />
            <Route
              path="*"
              element={
                <Link className="enlace" to="/">
                  Página no encontrada · Volver al catálogo
                </Link>
              }
            />
          </Routes>
        )}
      </main>
    </>
  );
}
