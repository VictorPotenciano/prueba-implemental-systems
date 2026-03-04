export const DEFAULT_DATA = [
  {
    id: "col-1",
    title: "Por hacer",
    groups: [
      {
        id: "grp-1a",
        title: "Diseño",
        collapsed: false,
        cards: [
          { id: "c-1", title: "Wireframes iniciales" },
          { id: "c-2", title: "Paleta de colores" },
        ],
      },
      {
        id: "grp-1b",
        title: "Investigación",
        collapsed: false,
        cards: [
          { id: "c-3", title: "Entrevistas usuario" },
          { id: "c-4", title: "Benchmarking" },
        ],
      },
    ],
  },
  {
    id: "col-2",
    title: "En progreso",
    groups: [
      {
        id: "grp-2a",
        title: "Desarrollo",
        collapsed: false,
        cards: [
          { id: "c-5", title: "Setup del proyecto" },
          { id: "c-6", title: "API de autenticación" },
        ],
      },
      {
        id: "grp-2b",
        title: "QA",
        collapsed: false,
        cards: [
          { id: "c-7", title: "Tests unitarios" },
          { id: "c-8", title: "Revisión accesibilidad" },
        ],
      },
    ],
  },
];
