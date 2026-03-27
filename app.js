/* ============================================
   GENIUS+ — JavaScript principal
   ============================================ */

// ===== Datos de profesiones =====
const profesiones = [
  { id: 'medicina',     emoji: '🏥', nombre: 'Medicina y Salud',       cursos: 8,  color: '#ff6b6b' },
  { id: 'derecho',      emoji: '⚖️', nombre: 'Derecho y Legal',         cursos: 6,  color: '#ffd700' },
  { id: 'finanzas',     emoji: '💰', nombre: 'Contabilidad y Finanzas', cursos: 9,  color: '#00d9b5' },
  { id: 'educacion',    emoji: '📚', nombre: 'Educación y Docencia',    cursos: 7,  color: '#4facfe' },
  { id: 'marketing',    emoji: '📣', nombre: 'Marketing y Ventas',      cursos: 10, color: '#f093fb' },
  { id: 'negocios',     emoji: '💼', nombre: 'Negocios y PYMES',        cursos: 8,  color: '#43e97b' },
  { id: 'construccion', emoji: '🏗️', nombre: 'Construcción y Arq.',     cursos: 5,  color: '#fa8231' },
  { id: 'rh',           emoji: '🤝', nombre: 'Recursos Humanos',        cursos: 6,  color: '#a29bfe' },
  { id: 'turismo',      emoji: '✈️', nombre: 'Turismo y Hotelería',     cursos: 5,  color: '#fd9644' },
  { id: 'agro',         emoji: '🌾', nombre: 'Agricultura y Campo',     cursos: 4,  color: '#b8e994' },
  { id: 'diseno',       emoji: '🎨', nombre: 'Diseño y Creatividad',    cursos: 7,  color: '#fd79a8' },
  { id: 'logistica',    emoji: '🚚', nombre: 'Logística y Transporte',  cursos: 4,  color: '#74b9ff' },
];

// ===== Datos de cursos =====
const cursos = [
  // MEDICINA
  {
    id: 1, categoria: 'medicina', tag: 'popular',
    titulo: 'IA para diagnósticos y expedientes médicos',
    desc: 'Aprende a usar ChatGPT y herramientas clínicas de IA para agilizar el trabajo en tu consultorio sin complicaciones.',
    imagen: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=75',
    duracion: '4h 30min', lecciones: 18, nivel: 2, rating: '4.9',
    temario: ['Introducción a la IA médica', 'Redactar diagnósticos con ChatGPT', 'Análisis de resultados de laboratorio', 'SOAP con IA', 'Privacidad y ética médica digital']
  },
  {
    id: 2, categoria: 'medicina', tag: 'nuevo',
    titulo: 'Nutrición y planes de dieta con IA',
    desc: 'Crea planes de nutrición personalizados en minutos. Perfecto para nutriólogos y médicos en práctica clínica.',
    imagen: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=75',
    duracion: '3h 15min', lecciones: 14, nivel: 1, rating: '4.8',
    temario: ['IA aplicada a nutrición', 'Generación de dietas personalizadas', 'Menús semanales automáticos', 'Educación al paciente con IA']
  },
  // DERECHO
  {
    id: 3, categoria: 'derecho', tag: 'popular',
    titulo: 'Análisis de contratos con IA en minutos',
    desc: 'Revisa, redacta y detecta riesgos en contratos legales usando Inteligencia Artificial. Ahorra horas de trabajo.',
    imagen: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&q=75',
    duracion: '5h 00min', lecciones: 22, nivel: 2, rating: '4.9',
    temario: ['Introducción a IA legal', 'Análisis de contratos con Claude', 'Detección de cláusulas riesgosas', 'Redacción asistida por IA', 'Ética y IA en el derecho']
  },
  {
    id: 4, categoria: 'derecho', tag: 'gratis',
    titulo: 'Investigación jurídica 10x más rápido',
    desc: 'Aprende a buscar jurisprudencia, tesis y leyes de forma ultra-rápida con herramientas de IA.',
    imagen: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=75',
    duracion: '2h 45min', lecciones: 11, nivel: 1, rating: '4.7',
    temario: ['Motores de búsqueda legal con IA', 'Resumen de sentencias', 'Organización de casos', 'Presentaciones legales con IA']
  },
  // FINANZAS
  {
    id: 5, categoria: 'finanzas', tag: 'popular',
    titulo: 'Contabilidad y declaraciones fiscales con IA',
    desc: 'Simplifica el SAT y tus declaraciones. Usa IA para automatizar reportes y atender mejor a tus clientes.',
    imagen: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=75',
    duracion: '6h 00min', lecciones: 26, nivel: 2, rating: '5.0',
    temario: ['IA y contabilidad básica', 'Automatización de reportes', 'Explicación de declaraciones al cliente', 'Excel + Copilot', 'CFDI y IA']
  },
  {
    id: 6, categoria: 'finanzas', tag: 'nuevo',
    titulo: 'Finanzas personales y asesoría con ChatGPT',
    desc: 'Aprende a dar asesoría financiera personalizada a tus clientes usando IA como asistente especializado.',
    imagen: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=75',
    duracion: '3h 30min', lecciones: 15, nivel: 1, rating: '4.8',
    temario: ['ChatGPT para asesores financieros', 'Análisis de portafolios', 'Reportes automáticos', 'Comunicación con clientes']
  },
  // EDUCACIÓN
  {
    id: 7, categoria: 'educacion', tag: 'popular',
    titulo: 'Clases y materiales didácticos con IA',
    desc: 'Crea exámenes, presentaciones, actividades y planes de clase en minutos. Para maestros de todos los niveles.',
    imagen: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=75',
    duracion: '4h 00min', lecciones: 20, nivel: 1, rating: '4.9',
    temario: ['IA para docentes', 'Crear exámenes automáticos', 'Presentaciones con IA', 'Retroalimentación personalizada', 'Gamificación']
  },
  {
    id: 8, categoria: 'educacion', tag: 'gratis',
    titulo: 'Educación inclusiva con Inteligencia Artificial',
    desc: 'Adapta tus materiales para estudiantes con diferentes necesidades usando herramientas de IA accesibles.',
    imagen: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=75',
    duracion: '2h 30min', lecciones: 10, nivel: 1, rating: '4.8',
    temario: ['Principios de educación inclusiva', 'IA para necesidades especiales', 'Materiales adaptados', 'Herramientas de accesibilidad']
  },
  // MARKETING
  {
    id: 9, categoria: 'marketing', tag: 'popular',
    titulo: 'Campañas de marketing digital con IA',
    desc: 'Crea contenido, anuncios, publicaciones y estrategias completas de marketing con herramientas de IA.',
    imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=75',
    duracion: '7h 00min', lecciones: 32, nivel: 2, rating: '4.9',
    temario: ['IA en marketing digital', 'Copywriting con ChatGPT', 'Imágenes con Midjourney', 'Estrategia de contenidos', 'Análisis de campañas']
  },
  {
    id: 10, categoria: 'marketing', tag: 'nuevo',
    titulo: 'Redes sociales en automático con IA',
    desc: 'Programa y crea contenido para todas tus redes sociales de un mes en un solo día usando IA.',
    imagen: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=75',
    duracion: '4h 45min', lecciones: 20, nivel: 1, rating: '4.8',
    temario: ['Estrategia de redes con IA', 'Creación de contenido masivo', 'Programación automática', 'Análisis de métricas']
  },
  // NEGOCIOS
  {
    id: 11, categoria: 'negocios', tag: 'popular',
    titulo: 'Plan de negocios y emprendimiento con IA',
    desc: 'Desde la idea hasta el pitch. Usa IA para validar tu negocio, hacer estudios de mercado y crear presentaciones.',
    imagen: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=75',
    duracion: '5h 30min', lecciones: 24, nivel: 1, rating: '4.9',
    temario: ['Validación de ideas con IA', 'Estudio de mercado automatizado', 'Plan de negocios con ChatGPT', 'Pitch deck con IA', 'Estrategia de precios']
  },
  {
    id: 12, categoria: 'negocios', tag: 'nuevo',
    titulo: 'Atención al cliente con chatbots de IA',
    desc: 'Implementa tu propio asistente virtual en WhatsApp o web. Sin programar. Para tu tienda o negocio.',
    imagen: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=75',
    duracion: '3h 45min', lecciones: 16, nivel: 2, rating: '4.7',
    temario: ['Qué son los chatbots', 'Herramientas sin código', 'Conectar a WhatsApp Business', 'Automatización de ventas']
  },
  // CONSTRUCCIÓN
  {
    id: 13, categoria: 'construccion', tag: 'popular',
    titulo: 'Presupuestos y planos con IA para constructores',
    desc: 'Genera presupuestos de obra detallados y optimiza el diseño de planos con herramientas de IA.',
    imagen: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=75',
    duracion: '4h 15min', lecciones: 18, nivel: 2, rating: '4.8',
    temario: ['IA en construcción', 'Presupuestos automáticos', 'AutoCAD + IA', 'Renders con IA', 'Gestión de proyectos']
  },
  // RH
  {
    id: 14, categoria: 'rh', tag: 'popular',
    titulo: 'Reclutamiento y selección de personal con IA',
    desc: 'Filtra CVs, redacta ofertas de trabajo atractivas y haz mejores entrevistas usando Inteligencia Artificial.',
    imagen: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=75',
    duracion: '4h 00min', lecciones: 18, nivel: 1, rating: '4.9',
    temario: ['IA en recursos humanos', 'Filtrado de CVs automático', 'Redacción de vacantes', 'Evaluación de candidatos', 'Onboarding digital']
  },
  {
    id: 15, categoria: 'rh', tag: 'nuevo',
    titulo: 'Clima laboral y evaluaciones de desempeño con IA',
    desc: 'Mide el bienestar de tu equipo y crea planes de desarrollo personalizados con herramientas de IA.',
    imagen: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=75',
    duracion: '3h 00min', lecciones: 13, nivel: 2, rating: '4.7',
    temario: ['Encuestas de clima con IA', 'Análisis de datos de equipo', 'Planes de desarrollo', 'Comunicación interna con IA']
  },
];

// ===== Preguntas frecuentes =====
const faqs = [
  {
    pregunta: '¿Necesito saber de tecnología para tomar los cursos?',
    respuesta: 'No. Los cursos están diseñados especialmente para personas que nunca han usado herramientas de IA. Empezamos desde cero y vamos paso a paso. Si sabes usar WhatsApp, puedes aprender IA.'
  },
  {
    pregunta: '¿Los cursos están en español mexicano?',
    respuesta: 'Sí, 100%. Todo el contenido está grabado y escrito en español mexicano, con ejemplos, leyes y contextos propios de México. No es una traducción del inglés.'
  },
  {
    pregunta: '¿En cuánto tiempo puedo ver resultados en mi trabajo?',
    respuesta: 'La mayoría de nuestros estudiantes reportan ahorros de tiempo desde la primera semana. Cada lección incluye una tarea práctica que puedes aplicar ese mismo día en tu trabajo.'
  },
  {
    pregunta: '¿Las herramientas de IA que enseñan son de pago?',
    respuesta: 'Enseñamos tanto las versiones gratuitas como las de pago. Empezamos siempre con las opciones gratuitas para que puedas practicar sin gastar. Después explicamos cuándo vale la pena pagar.'
  },
  {
    pregunta: '¿Recibo algún certificado al terminar?',
    respuesta: 'Sí. Con el plan Profesional recibes un certificado digital descargable al completar cada curso. El certificado incluye el nombre del curso, fecha y puedes compartirlo en LinkedIn.'
  },
  {
    pregunta: '¿Puedo cancelar mi suscripción cuando quiera?',
    respuesta: 'Claro. No hay contratos ni penalizaciones. Puedes cancelar en cualquier momento desde tu cuenta. Si cancelas, mantienes acceso hasta el fin del período pagado.'
  },
  {
    pregunta: '¿Tienen facturas electrónicas (CFDI)?',
    respuesta: 'Sí. Emitimos facturas electrónicas con todos los datos fiscales para personas físicas y morales. El plan Empresarial incluye facturación automática mensual.'
  },
  {
    pregunta: '¿Los videos tienen subtítulos?',
    respuesta: 'Sí, todos los videos cuentan con subtítulos en español. También hay transcripciones descargables para que puedas leer el contenido cuando no tengas audio disponible.'
  }
];

// ===== Estado =====
let filtroActual = 'todos';
let cursosVisibles = 6;

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderProfesiones();
  renderCursos();
  renderFAQ();
  initNavbar();
  initFiltros();
  initHamburger();
  initLoadMore();
});

// ===== Navbar scroll =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ===== Hamburger =====
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===== Render Profesiones =====
function renderProfesiones() {
  const grid = document.getElementById('profesionesGrid');
  grid.innerHTML = profesiones.map(p => `
    <div class="profesion-card" data-id="${p.id}" onclick="filterByProfesion('${p.id}')">
      <span class="profesion-emoji">${p.emoji}</span>
      <div class="profesion-name">${p.nombre}</div>
      <div class="profesion-count">${p.cursos} cursos disponibles</div>
    </div>
  `).join('');
}

function filterByProfesion(id) {
  filtroActual = id;
  cursosVisibles = 6;

  // Update profesion cards
  document.querySelectorAll('.profesion-card').forEach(c => {
    c.classList.toggle('active', c.dataset.id === id);
  });

  // Update filtro buttons
  document.querySelectorAll('.filtro-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === id);
  });

  renderCursos();

  // Scroll to cursos
  document.getElementById('cursos').scrollIntoView({ behavior: 'smooth' });
}

// ===== Filtros =====
function initFiltros() {
  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filtroActual = btn.dataset.filter;
      cursosVisibles = 6;
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCursos();
    });
  });
}

// ===== Render Cursos =====
function renderCursos() {
  const grid = document.getElementById('cursosGrid');
  const btn = document.getElementById('loadMoreBtn');

  let filtered = filtroActual === 'todos'
    ? cursos
    : cursos.filter(c => c.categoria === filtroActual);

  const visible = filtered.slice(0, cursosVisibles);
  btn.style.display = filtered.length > cursosVisibles ? 'inline-flex' : 'none';

  grid.innerHTML = visible.map(c => renderCursoCard(c)).join('');

  // Animate in
  grid.querySelectorAll('.curso-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

function renderCursoCard(c) {
  const nivel = ['Principiante', 'Intermedio', 'Avanzado'][c.nivel - 1];
  const dots = [1,2,3].map(d => `<span class="level-dot ${d <= c.nivel ? 'active' : ''}"></span>`).join('');
  const badgeClass = { gratis: 'badge-gratis', nuevo: 'badge-nuevo', popular: 'badge-popular' }[c.tag] || '';
  const badgeText = { gratis: 'GRATIS', nuevo: 'NUEVO', popular: 'POPULAR' }[c.tag] || '';

  return `
    <div class="curso-card" onclick="openModal(${c.id})">
      <div class="curso-thumb">
        <img src="${c.imagen}" alt="${c.titulo}" loading="lazy" />
        <div class="curso-thumb-overlay"></div>
        <div class="curso-play-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
        </div>
        ${badgeText ? `<span class="curso-badge ${badgeClass}">${badgeText}</span>` : ''}
        <span class="curso-duration">${c.duracion}</span>
      </div>
      <div class="curso-body">
        <div class="curso-category">${getCategoryLabel(c.categoria)}</div>
        <h3 class="curso-title">${c.titulo}</h3>
        <p class="curso-desc">${c.desc}</p>
        <div class="curso-meta">
          <div class="curso-level">
            <div class="level-dots">${dots}</div>
            <span>${nivel}</span>
          </div>
          <span class="curso-lessons">${c.lecciones} lecciones</span>
          <span class="curso-rating">★ ${c.rating}</span>
        </div>
      </div>
    </div>
  `;
}

function getCategoryLabel(cat) {
  const map = {
    medicina: 'Medicina y Salud',
    derecho: 'Derecho',
    finanzas: 'Contabilidad',
    educacion: 'Educación',
    marketing: 'Marketing',
    negocios: 'Negocios',
    construccion: 'Construcción',
    rh: 'Recursos Humanos'
  };
  return map[cat] || cat;
}

// ===== Load More =====
function initLoadMore() {
  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    cursosVisibles += 6;
    renderCursos();
  });
}

// ===== Modal =====
function openModal(id) {
  const curso = cursos.find(c => c.id === id);
  if (!curso) return;

  const nivel = ['Principiante', 'Intermedio', 'Avanzado'][curso.nivel - 1];
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div style="margin-bottom:20px">
      <div class="curso-category" style="margin-bottom:8px">${getCategoryLabel(curso.categoria)}</div>
      <h2 style="font-family:'Sora',sans-serif;font-size:22px;font-weight:800;line-height:1.3;margin-bottom:12px">${curso.titulo}</h2>
      <p style="font-size:14px;color:var(--text-muted);line-height:1.7">${curso.desc}</p>
    </div>

    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:24px;font-size:13px;color:var(--text-muted)">
      <span>⏱️ ${curso.duracion}</span>
      <span>📹 ${curso.lecciones} lecciones</span>
      <span>📊 ${nivel}</span>
      <span>⭐ ${curso.rating} / 5.0</span>
    </div>

    <div style="background:var(--dark-4);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:24px">
      <h4 style="font-size:14px;font-weight:700;margin-bottom:14px;color:var(--text)">Contenido del curso:</h4>
      <ul style="display:flex;flex-direction:column;gap:10px">
        ${curso.temario.map((t, i) => `
          <li style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--text-muted)">
            <span style="width:24px;height:24px;background:var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--primary-light);flex-shrink:0">${i+1}</span>
            ${t}
          </li>
        `).join('')}
      </ul>
    </div>

    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <a href="#" class="btn-primary-full" style="flex:1;min-width:180px;cursor:pointer" onclick="closeModal()">
        ${curso.tag === 'gratis' ? '🎁 Ver curso gratis' : '🚀 Empezar ahora'}
      </a>
      <button onclick="closeModal()" style="background:transparent;border:1.5px solid var(--border-hover);color:var(--text-muted);padding:14px 20px;border-radius:12px;font-size:14px;cursor:pointer;font-weight:600">
        Cerrar
      </button>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ===== FAQ =====
function renderFAQ() {
  const list = document.getElementById('faqList');
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-question" onclick="toggleFAQ(${i})">
        <span>${f.pregunta}</span>
        <div class="faq-icon">+</div>
      </div>
      <div class="faq-answer" id="faq-answer-${i}">
        <div class="faq-answer-inner">${f.respuesta}</div>
      </div>
    </div>
  `).join('');
}

function toggleFAQ(i) {
  const item = document.getElementById(`faq-${i}`);
  const answer = document.getElementById(`faq-answer-${i}`);
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
    const ans = el.querySelector('.faq-answer');
    if (ans) ans.style.maxHeight = '0';
  });

  // Toggle current
  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

// ===== Video Demo =====
function playDemo() {
  const wrapper = document.getElementById('demoVideo');
  wrapper.innerHTML = `
    <div style="position:relative;aspect-ratio:16/9;background:#000;border-radius:20px;overflow:hidden">
      <iframe
        src="https://www.youtube.com/embed/JTxsNm9IdYU?autoplay=1&cc_load_policy=1&cc_lang_pref=es&hl=es"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
        style="position:absolute;inset:0;width:100%;height:100%"
        title="Introducción a la IA - Genius+"
      ></iframe>
    </div>
  `;
}

// ===== Intersection Observer para animaciones =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.paso, .tool-card, .testimonio-card, .precio-card');
  elements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // Custom observer que aplica visible
  const visObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        visObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.paso, .tool-card, .testimonio-card, .precio-card').forEach(el => {
    visObs.observe(el);
  });
});
