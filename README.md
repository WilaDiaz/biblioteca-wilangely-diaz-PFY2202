# Lecturas para Todos

Wilangely Díaz · PFY2202 · Evaluación Final Transversal · Forma B

Aplicación de consulta para una biblioteca ficticia. Permite ver libros por género, disponibilidad y préstamos por usuario. El acceso es directo y los datos son de solo lectura.

[Abrir la biblioteca](https://wiladiaz.github.io/biblioteca-wilangely-diaz-PFY2202/) · [Evidencias](evidencias/Evidencias_Wilangely_Diaz_PFY2202.pdf)

## Resultados de Cypress

[Seis pruebas aprobadas de seis](evidencias/cypress.txt). Istanbul registró 96,2 % de líneas, 93,25 % de sentencias, 93,47 % de funciones y 85,71 % de ramas. [Capturas del recorrido](evidencias/cypress/biblioteca.cy.js).

## Puesta en marcha

Usar Node.js 22.12 o superior y npm. Desde la carpeta con package.json, ejecutar en este orden:

```sh
npm ci
npm run dev
```

Abrir la URL local que imprime Vite. Para observar las dos solicitudes, abrir Herramientas de desarrollador, seleccionar Red → Fetch/XHR y recargar la página. Usar localhost o 127.0.0.1 con service workers habilitados. El primer montaje puede tardar unos segundos.

**HTML autónomo.** Wilangely_Diaz_PFY2202_HTML_Semana1.html es la versión compilada para AVA. Al abrirla con doble clic usa una copia local de los datos. Para ver las integraciones y ejecutar las pruebas se debe usar el proyecto con Vite. La orden `npm run build` genera dist y vuelve a crear el HTML.

## Arquitectura y datos

- src/main.jsx registra MSW, monta React y conecta Redux con Provider. HashRouter permite volver atrás y recargar enlaces internos.
- src/App.jsx define el catálogo en #/, el directorio en #/usuarios y cada ficha en #/usuarios/:id. Ficha muestra la disponibilidad y enlaza los nombres con Perfil. Tailwind adapta las columnas y los controles según el ancho. Las cubiertas son composiciones CSS originales.
- src/datos.js contiene 17 registros, 6 personas ficticias y 9 préstamos activos. Los ISBN son identificadores simulados con dígito verificador. Las devoluciones son fechas previstas del conjunto de demostración.
- src/api.js usa MSW para responder GET api/libros con título, autor, ISBN, género y total de ejemplares. POST graphql ejecuta la consulta Lectores y devuelve usuarios y préstamos con el identificador de la obra y sus fechas. Los errores muestran una opción para reintentar.
- src/estado.js usa Redux Toolkit. La acción cargar consulta ambos recursos en paralelo. El selector enlaza las obras con los préstamos por identificador, resta las copias en préstamo del total y muestra como máximo diez obras por género. El filtro de disponibilidad opera sobre esa selección. El directorio conserva todos los préstamos, incluso los de títulos fuera del límite.

## Cómo verificarlo

1. Elegir Novela. Se ven 10 títulos de los 11 del género.
2. En Poesía, activar Solo disponibles. Desolación permanece y el libro con cero copias disponibles desaparece.
3. Abrir Camila Rojas desde La casa de los espíritus. Comprobar dos préstamos y sus fechas. Volver a Usuarios y abrir Diego Pérez para ver el estado vacío.
4. Abrir Valentina León. La última niebla sigue en su ficha aunque es la undécima novela.

## Pruebas y evidencias

- `npm test` ejecuta nueve pruebas Jest y React Testing Library. El informe en coverage/lcov-report/index.html incluye la aplicación, estado, datos e integraciones. Excluye el montaje de navegador main.jsx. [Resultados](evidencias/jest.txt).
- `npx cypress install` instala el navegador de Cypress si es necesario. `npm run e2e` inicia Vite en modo instrumentado en 127.0.0.1:5189, ejecuta los seis casos de cypress/e2e/biblioteca.cy.js y apaga el servidor. En Windows también se puede abrir Ejecutar-Cypress.cmd.
- El modo e2e instrumenta los cinco módulos de src mediante Istanbul. Cada caso envía window.__coverage__ a la tarea medir. Se combinan los contadores, se genera coverage/e2e/index.html y se exige más del 50 % en líneas, funciones, ramas y sentencias, además de seis casos aprobados. Los resultados se guardan en evidencias/cypress.txt y las capturas en evidencias/cypress/.
- [Verificación adicional en Chrome](evidencias/chrome.txt) con Playwright e Istanbul, independiente de Cypress. [Extractos de respuestas HTTP](evidencias/red.txt).
- GitHub Actions ejecuta la instalación, las pruebas, la compilación y Cypress en cada push. Los informes se adjuntan a la ejecución como resultados-biblioteca.

## Vistas

[Catálogo](evidencias/01-catalogo.png) · [Filtro](evidencias/02-novela.png) · [Disponibilidad](evidencias/04-disponibles.png) · [Directorio](evidencias/05-usuarios.png) · [Perfil](evidencias/06-perfil.png) · [Móvil](evidencias/07-movil.png)

