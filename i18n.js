(() => {
  const saved = localStorage.getItem('lang');
  const lang = saved || ((navigator.language || '').startsWith('es') ? 'es' : 'en');

  const btn = document.createElement('button');
  btn.textContent = lang === 'es' ? 'English' : 'Español';
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;padding:10px 16px;border:0;border-radius:6px;background:#1e4de6;color:#fff;cursor:pointer';
  btn.onclick = () => { localStorage.setItem('lang', lang === 'es' ? 'en' : 'es'); location.reload(); };
  document.body.appendChild(btn);
  document.documentElement.lang = lang;
  if (lang === 'es') return;

  // Las claves que terminan en … coinciden por el comienzo del texto
  const EN = {
    'INICIO':'HOME', 'SOBRE MI':'ABOUT', 'CURRICULUM':'RESUME', 'CONTACTO':'CONTACT',
    'Diseñador web - Full Stack':'Web Designer - Full Stack',
    'Sobre Mí':'About Me',
    'Buenos días…':'Good morning, afternoon or evening! Wherever you are reading from, greetings, and thank you for taking the time to read my resume. My name is Jefferson Rosales.',
    'Soy un joven…':'I am 22 years old and looking for a job in web and full-stack development. I have not been doing this for long, but I aim to get better, and guidance from experts would help a lot. I hope something here catches your attention.',
    'Datos Personales':'Personal Details', 'Cumpleaños':'Birthday', 'Teléfono':'Phone', 'Dirección':'Address', 'Cargo':'Role',
    'Intereses':'Interests', 'JUEGOS':'GAMES', 'MUSICA':'MUSIC', 'VIAJAR':'TRAVEL', 'LIBROS':'BOOKS', 'AUTOS':'CARS', 'Natación':'Swimming', 'Guiones':'Scripts',
    'Ver Currículums':'View Resumes',
    'Comunicación':'Communication', 'Trabajo en Equipo':'Teamwork', 'Creatividad':'Creativity', 'Dedicación':'Dedication', 'Puntualidad':'Punctuality',
    'Curriculum':'Resume', 'Educación':'Education', 'Experiencia de trabajo':'Work Experience',
    'Técnico Junior en mercadeo':'Junior Marketing Technician',
    'Egresado como…':'Graduated as a marketing technician, prepared to start ventures in business.',
    'Bilingüe Inglés-Español':'English-Spanish Bilingual',
    'Bilingüe con…':'Able to communicate with native English speakers. Level: B2.',
    'Javascript. Curso avanzado.':'JavaScript. Advanced course.', 'Curso en línea.':'Online course.',
    'Curso avanzado de…':'Advanced JavaScript course focused on object-oriented programming and DOM manipulation.',
    'Monitor jefe…':'Head Monitor. Shelf Monitoring and Control Department.',
    'Este fue un periodo también…':'An internship aimed at closer contact with customers and contractors, to strengthen my social and communication skills and learn the work environment.',
    'Facturador…':'Billing Clerk. Accounts Payable Department',
    'Este periodo fue de pasantías…':'A paid internship. I invoiced club members, tracked accounts payable and collected from overdue members.',
    'Creador de SIG: Risk.':'Creator of GIS: Risk.',
    'Una página web que…':'A website to visualize natural disaster risk in Zulia state. Built by a team of 4, where I handled front-end and back-end development. It informs about risk zones and prevention measures.',
    'Habilidades actuales':'Current Skills', 'Lenguajes':'Languages', 'Backend y datos':'Backend and Data', 'Frontend y mapas':'Frontend and Mapping', 'Datos e IA':'Data and AI', 'Herramientas':'Tools',
    'JavaScript, TypeScript, Python, SQL,…':'JavaScript, TypeScript, Python, SQL, HTML/CSS, Luau (basic)',
    'Node.js, Express, APIs REST…':'Node.js, Express, REST APIs, JWT, bcrypt, PostgreSQL, PostGIS',
    'React, Vite, Leaflet.js, ArcGIS Maps SDK, diseño…':'React, Vite, Leaflet.js, ArcGIS Maps SDK, responsive design',
    'RAG local con…':'Local RAG with Ollama, embeddings, Random Forest, XGBoost, transfer learning',
    'Proyectos':'Projects', 'Eche un vistazo':'Take a look',
    'Tú Nombre':'Your Name', 'Número telefónico':'Phone Number', 'Dirección de correo':'Email Address', 'Tema':'Subject', 'Mensaje':'Message', 'Enviar Mensaje':'Send Message',
    'Venezuela. Maracaibo…':'Maracaibo, Zulia State, Venezuela', 'Llamanos:…':'Call me: +58 426-2668412',
    'Mis Currículums':'My Resumes', 'Selecciona el idioma de tu preferencia':'Choose your preferred language', 'Volver al Portfolio':'Back to Portfolio',
    'Contacto':'Contact', 'Maracaibo, Venezuela · 100% remoto':'Maracaibo, Venezuela · 100% remote',
    'Full-Stack & Backend · Web GIS con PostGIS · AI/RAG':'Full-Stack & Backend · Web GIS with PostGIS · AI/RAG',
    'Construyo APIs…':'I build APIs, spatial databases and map-based applications. Native Spanish, English B2–C1.',
    'Proyectos destacados':'Featured Projects', 'Más proyectos':'More Projects', 'Prototipos front-end':'Front-end Prototypes',
    'Maquetas de interfaz…':'HTML, CSS and JavaScript interface mockups, with no backend and limited features.',
    'Disponible para trabajo remoto':'Available for remote work', 'Escríbeme a':'Email me at', '. Zona horaria…':'. Time zone UTC−4.',
    'Arquitectura:':'Architecture:',
    'Tesis en desarrollo…':'Thesis in progress · private code, demo on request',
    'Gestión de zonas de riesgo…':'Risk zone management for Zulia state, with roles, JWT authentication and PDF/Word reports.',
    'Leaflet / ArcGIS →…':'Leaflet / ArcGIS → Express API → PostgreSQL/PostGIS. Validated with NASA FIRMS, NASA POWER, SoilGrids and FAO/IIASA HWSD.',
    'Prototipo de arquitectura…':'Architecture prototype · team of 5',
    'Base de conocimiento para la División…':'Knowledge base on the Wayuu people for the Research Division. Web demo with a simulated query.',
    'Trabajo de campo →…':'Field work → human curation → knowledge base → RAG with text generation.',
    'Stack previsto: Python':'Planned stack: Python',
    'En desarrollo':'In progress', 'Emulador de NES…':'NES emulator in Python with a desktop launcher.',
    'Lanzador PyQt6…':'PyQt6 launcher → emulation process (6502 CPU, PPU, MMC3 mapper) → Pygame window.',
    'Versión 1':'Version 1', 'Visor de materiales en 2D y 3D.':'2D and 3D material viewer.',
    'Aplicación en C…':'C application rendering with sokol_gfx.',
    'RAG 100% local…':'100% local RAG on the Monster Hunter series, with its own API.',
    'Gestor de tareas…':'Full-stack task manager with CRUD and authentication.',
    'Explorador de países…':'Country explorer with search and filters.',
    'Perfil, repositorios…':'Profile, repositories by stars and languages.',
    'Clasificación de cobertura…':'Land-cover classification (~92% validation accuracy). Pair project.',
    'Sistema de inventario y ventas':'Inventory and Sales System', 'Control de entradas…':'Stock in and out tracking for a fashion store.',
    'Minijuegos y puzzles…':'Minigames and puzzles for a Roblox game, as part of a team.',
    'Deep Learning para GIS':'Deep Learning for GIS', 'Placas vehiculares':'License Plates', 'Diccionario':'Dictionary', 'Foro comunitario':'Community Forum', 'BlackMesa (en equipo)':'BlackMesa (team project)',
    'Ver código':'View code'
  };
  const prefixes = Object.keys(EN).filter(k => k.endsWith('…'));
  const translate = (raw) => {
    const text = raw.replace(/\s+/g, ' ').trim();
    const key = EN[text] ? text : prefixes.find(p => text.startsWith(p.slice(0, -1)));
    return key ? raw.match(/^\s*/)[0] + EN[key] + raw.match(/\s*$/)[0] : raw;
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('script, style')) node.textContent = translate(node.textContent);
  }
  document.querySelectorAll('[placeholder]').forEach(el => el.placeholder = translate(el.placeholder));
})();
