beforeEach(() => {
  cy.visit("/");
  cy.get("article").should("have.length", 16);
});
afterEach(() => cy.window().then((win) => cy.task("medir", win.__coverage__)));
it("limita el catálogo a diez novelas", () => {
  cy.contains("button", "Novela").click();
  cy.get("article").should("have.length", 10);
  cy.contains("La última niebla").should("not.exist");
  cy.screenshot("novelas");
});
it("distingue las copias agotadas de las disponibles", () => {
  cy.contains("button", "Poesía").click();
  cy.contains("0 disponibles").should("exist");
  cy.get("input").check();
  cy.get("article").should("have.length", 1).and("contain", "Desolación");
  cy.get("input").uncheck();
  cy.get("article").should("have.length", 2);
});
it("vincula las copias prestadas con el lector y sus fechas", () => {
  cy.contains("article", "La casa de los espíritus").within(() => {
    cy.contains("2 prestadas");
    cy.contains("2 disponibles");
    cy.contains("Matías Soto");
    cy.contains("Camila Rojas").click();
  });
  cy.location("hash").should("eq", "#/usuarios/0");
  cy.contains("Isabel Allende");
  cy.contains("02/12/2026");
  cy.contains("16/12/2026");
  cy.get("article").should("have.length", 2);
  cy.screenshot("prestamos");
});
it("permite ver usuarios sin préstamos y volver", () => {
  cy.contains("nav a", "Usuarios").click();
  cy.contains("Diego Pérez").click();
  cy.contains("Sin préstamos activos");
  cy.contains("Todos los usuarios").click();
  cy.get(".persona").should("have.length", 6);
});
it("conserva el género al volver en móvil", () => {
  cy.viewport(390, 844);
  cy.contains("button", "Cuento").click();
  cy.contains("Gabriel Silva").click();
  cy.contains("Ficciones");
  cy.contains("nav a", "Catálogo").click();
  cy.get("article").should("have.length", 2);
  cy.contains("button", "Cuento").should("have.attr", "aria-pressed", "true");
  cy.screenshot("movil");
});
it("accede desde el directorio al préstamo de la undécima novela", () => {
  cy.contains("nav a", "Usuarios").click();
  cy.contains("Valentina León").click();
  cy.contains("La última niebla");
  cy.contains("24/12/2026");
});
