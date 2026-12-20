// Registros ficticios. Cada índice identifica una obra en los préstamos.
const obras = [
  ["La casa de los espíritus", "Isabel Allende", "Novela", 4],
  ["El principito", "Antoine de Saint-Exupéry", "Fantasía", 3],
  ["Veinte poemas de amor", "Pablo Neruda", "Poesía", 2],
  ["Ficciones", "Jorge Luis Borges", "Cuento", 5],
  ["Pedro Páramo", "Juan Rulfo", "Novela", 2],
  ["Desolación", "Gabriela Mistral", "Poesía", 3],
  ["El hobbit", "J. R. R. Tolkien", "Fantasía", 4],
  ["Bestiario", "Julio Cortázar", "Cuento", 2],
  ["Cien años de soledad", "Gabriel García Márquez", "Novela", 3],
  ["La tregua", "Mario Benedetti", "Novela", 4],
  ["Rayuela", "Julio Cortázar", "Novela", 3],
  ["El túnel", "Ernesto Sabato", "Novela", 2],
  ["La amortajada", "María Luisa Bombal", "Novela", 3],
  ["Coronación", "José Donoso", "Novela", 2],
  ["El lugar sin límites", "José Donoso", "Novela", 2],
  ["La ciudad y los perros", "Mario Vargas Llosa", "Novela", 3],
  ["La última niebla", "María Luisa Bombal", "Novela", 2],
];
export const libros = obras.map(([titulo, autor, genero, total], id) => {
  const base = String(978956000100 + id);
  const suma = [...base].reduce(
    (s, n, i) => s + Number(n) * (i % 2 ? 3 : 1),
    0,
  );
  return {
    id,
    titulo,
    autor,
    genero,
    total,
    isbn: base + ((10 - (suma % 10)) % 10),
  };
});
const personas = [
  "Camila Rojas",
  "Matías Soto",
  "Emilia Díaz",
  "Gabriel Silva",
  "Valentina León",
  "Diego Pérez",
];
const movimientos = [
  [0, 0, 2],
  [0, 1, 4],
  [1, 0, 5],
  [1, 4, 6],
  [2, 2, 6],
  [3, 2, 7],
  [3, 3, 8],
  [4, 6, 9],
  [4, 16, 10],
];
export const usuarios = personas.map((nombre, id) => ({
  id,
  nombre,
  prestamos: movimientos
    .filter(([lector]) => lector === id)
    .map(([, libro, dia]) => ({
      libro,
      inicio: "2026-12-" + String(dia).padStart(2, "0"),
      devolucion: "2026-12-" + (dia + 14),
    })),
}));
