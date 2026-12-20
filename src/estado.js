import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import { consultar } from "./api";
export const cargar = createAsyncThunk("biblioteca/cargar", consultar);
const biblioteca = createSlice({
  name: "biblioteca",
  initialState: { libros: [], usuarios: [], estado: "inicio", genero: "Todos" },
  reducers: {
    filtrar(state, action) {
      state.genero = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(cargar.pending, (state) => {
        state.estado = "cargando";
      })
      .addCase(cargar.fulfilled, (state, action) => {
        Object.assign(state, action.payload, { estado: "listo" });
      })
      .addCase(cargar.rejected, (state) => {
        state.estado = "error";
      }),
});
export const { filtrar } = biblioteca.actions;
export const crearStore = () =>
  configureStore({ reducer: { biblioteca: biblioteca.reducer } });
export function seleccionar(libros, usuarios, genero) {
  const cupos = {};
  return libros
    .filter((l) => {
      cupos[l.genero] = (cupos[l.genero] || 0) + 1;
      return (
        (genero === "Todos" || genero === l.genero) && cupos[l.genero] <= 10
      );
    })
    .map((l) => {
      const lectores = usuarios.filter((u) =>
        u.prestamos.some((p) => p.libro === l.id),
      );
      const prestadas = usuarios
        .flatMap((u) => u.prestamos)
        .filter((p) => p.libro === l.id).length;
      return { ...l, lectores, prestadas, disponibles: l.total - prestadas };
    });
}
