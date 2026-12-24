const FEATURED = [
  { title: "GIS Risk Zulia", status: "Tesis en desarrollo · código privado, demo a solicitud",
    cover: "gis-risk-zulia.png",
    desc: "Gestión de zonas de riesgo en el estado Zulia, con roles, autenticación JWT y reportes PDF/Word.",
    arch: "Leaflet / ArcGIS → API Express → PostgreSQL/PostGIS. Validación con NASA FIRMS, NASA POWER, SoilGrids y FAO/IIASA HWSD.",
    tags: ["Node.js", "Express", "PostGIS", "ArcGIS", "Leaflet", "JWT"] },
  { title: "Research Knowledge & RAG Platform · LUZ", status: "Prototipo de arquitectura · equipo de 5",
    cover: "rag-luz.png",
    desc: "Base de conocimiento para la División de Investigación sobre el pueblo wayuú. Demo web con consulta simulada.",
    arch: "Trabajo de campo → curaduría humana → base de conocimiento → RAG con generación de texto.",
    tags: ["RAG", "Stack previsto: Python", "TypeScript", "Node.js", "REST"] },
  { title: "RetroPy", status: "En desarrollo", cover: "retropy.png",
    desc: "Emulador de NES en Python con lanzador de escritorio.",
    arch: "Lanzador PyQt6 → proceso de emulación (CPU 6502, PPU, mapper MMC3) → ventana Pygame.",
    tags: ["Python", "PyPy", "Pygame", "PyQt6"] },
  { title: "VisorMateriales_v1", status: "Versión 1", cover: "visor-materiales.png",
    desc: "Visor de materiales en 2D y 3D.",
    arch: "Aplicación en C con renderizado sobre sokol_gfx.",
    tags: ["C", "sokol_gfx", "2D/3D"] }
];

const OTHERS = [
  { title: "Los archivos del cazador", cover: "cazador.png", desc: "RAG 100% local sobre la saga Monster Hunter, con API propia.", tags: ["PostgreSQL", "Docker", "Ollama"] },
  { title: "TaskFlow", desc: "Gestor de tareas full-stack con CRUD y autenticación.", tags: ["Node.js", "PostgreSQL", "JWT"] },
  { title: "Meridian", desc: "Explorador de países con búsqueda y filtros.", tags: ["React", "Vite"], repo: "https://github.com/JaylooxJeffy/meridian" },
  { title: "GitHub Dashboard", desc: "Perfil, repositorios por estrellas y lenguajes.", tags: ["React", "GitHub API"] },
  { title: "Deep Learning para GIS", desc: "Clasificación de cobertura terrestre (~92% en validación). Trabajo en pareja.", tags: ["Python", "MobileNetV2", "EuroSAT"] },
  { title: "Sistema de inventario y ventas", desc: "Control de entradas y salidas para una tienda de moda.", tags: ["Python", "Freelance"] },
  { title: "Midnight Ascent", desc: "Minijuegos y puzzles para un juego de Roblox, en equipo.", tags: ["Luau", "Freelance"] }
];

const DEMOS = [
  ["San Isidro Labrador", "san-isidro"], ["BlackMesa (en equipo)", "blackmesa"],
  ["Placas vehiculares", "placas"], ["BetPro", "betpro"], ["Diccionario", "diccionario"],
  ["AprenderYa", "aprenderya"], ["Foro comunitario", "foro"]
];
