import { useState } from "react";

const basePath = import.meta.env.BASE_URL;
const appStorePath = `${basePath}app-store/`;
const assetPath = `${basePath}assets`;

const assets = {
  logo: `${assetPath}/208dc.svg`,
  hero: `${assetPath}/1e21c.svg`,
  cardBgOne: `${assetPath}/178b0.svg`,
  adult: `${assetPath}/fc2a1.svg`,
  leftChild: `${assetPath}/2505d.svg`,
  rightChild: `${assetPath}/779d6.svg`,
  tableOne: `${assetPath}/8ffcd.svg`,
  gameBoard: `${assetPath}/bdbbd.svg`,
  adultHand: `${assetPath}/d30b3.svg`,
  accessories: `${assetPath}/6489b.svg`,
  cardBgTwo: `${assetPath}/89bec.svg`,
  leftAdult: `${assetPath}/a3c3a.svg`,
  rightAdult: `${assetPath}/727d2.svg`,
  child: `${assetPath}/2e323.svg`,
  tableTwo: `${assetPath}/a0338.svg`,
  leftStoryCard: `${assetPath}/9fada.svg`,
  rightStoryCard: `${assetPath}/0863f.svg`,
  childGesture: `${assetPath}/8f25a.svg`,
  tableCards: `${assetPath}/1ee54.svg`,
  centerPlayer: `${assetPath}/8294a.svg`,
  leftPlayer: `${assetPath}/b6ecf.svg`,
  rightPlayer: `${assetPath}/17e72.svg`,
  tableThree: `${assetPath}/e3e71.svg`,
  gamePieces: `${assetPath}/a5496.svg`,
  leftMovingHand: `${assetPath}/ffc4d.svg`,
  rightMovingHand: `${assetPath}/0495d.svg`,
  ctaLogo: `${assetPath}/9db3b.svg`,
  appIcon: `${assetPath}/patio-app-icon.webp`,
  appStoreMark: `${assetPath}/app-store-mark.svg`,
  appScreenLogo: `${assetPath}/c7266.svg`,
  appScreenFrame: `${assetPath}/30f95.svg`,
  appScreenAdult: `${assetPath}/0f29c.svg`,
  appScreenLeftChild: `${assetPath}/da1ae.svg`,
  appScreenRightChild: `${assetPath}/de385.svg`,
  appScreenTable: `${assetPath}/7adf9.svg`,
  appScreenGameBoard: `${assetPath}/9c0a0.svg`,
  appScreenAdultHand: `${assetPath}/3dac6.svg`,
  appScreenAccessories: `${assetPath}/6cd49.svg`,
  appDiscoverCalendar: `${assetPath}/ad7a2.svg`,
  appDiscoverLocation: `${assetPath}/97788.svg`,
  appDiscoverDice: `${assetPath}/3ae6e.svg`,
  appDiscoverUsers: `${assetPath}/10f53.svg`,
  appDiscoverTicket: `${assetPath}/715d7.svg`,
  appDetailCalendar: `${assetPath}/30004.svg`,
  appDetailUsers: `${assetPath}/59428.svg`,
  appDetailDice: `${assetPath}/9f691.svg`,
  appDetailTrophy: `${assetPath}/02e80.svg`,
  appScreenSessions: `${assetPath}/b46be.svg`,
  appScreenGames: `${assetPath}/ece48.svg`,
  appScreenProfile: `${assetPath}/d3782.svg`,
  appScreenConfirmed: `${assetPath}/61900.svg`,
  appScreenTicketLogo: `${assetPath}/a33cd.svg`,
};

const sessions = [
  {
    category: "COOPERATIVOS · 6–12 AÑOS",
    name: "Espacio Olavide",
    title: "Sábado en equipo",
    date: "Sáb 12 dic · 11:00–13:00",
    detail: "Madrid · Dixit, Dobble…",
    availability: "6 plazas libres",
    art: "family",
  },
  {
    category: "CREATIVIDAD · 6–12 AÑOS",
    name: "Café de juegos La Partida",
    title: "Domingo de imaginación",
    date: "Dom 13 dic · 11:00",
    detail: "Madrid · Juego creativo en grupo…",
    availability: "Consulta las plazas disponibles",
    art: "story",
  },
  {
    category: "COOPERATIVOS · 6–12 AÑOS",
    name: "Ludoteca Vallehermoso",
    title: "Sábado en equipo",
    date: "Sáb 19 dic · Consulta horarios",
    detail: "Madrid · Dixit, Dobble…",
    availability: "Consulta las plazas disponibles",
    art: "players",
  },
] as const;

const faqs = [
  {
    question: "¿Tengo que saber jugar?",
    answer: "No. Las sesiones son guiadas y te enseñamos las reglas.",
  },
  {
    question: "¿Con quién puedo ir?",
    answer: "Con amigos, en familia o en grupo. Consulta las edades de cada sesión.",
  },
  {
    question: "¿Cómo reservo una plaza?",
    answer: "Desde la app: elige una sesión, indica quién viene y confirma tu reserva.",
  },
];

function SessionArtwork({ type }: { type: (typeof sessions)[number]["art"] }) {
  if (type === "family") {
    return (
      <div className="session-art" aria-hidden="true">
        <img className="art-bg" src={assets.cardBgOne} alt="" />
        <img className="art-piece family-adult" src={assets.adult} alt="" />
        <img className="art-piece family-left-child" src={assets.leftChild} alt="" />
        <img className="art-piece family-right-child" src={assets.rightChild} alt="" />
        <img className="art-piece family-table" src={assets.tableOne} alt="" />
        <img className="art-piece family-board" src={assets.gameBoard} alt="" />
        <img className="art-piece family-hand" src={assets.adultHand} alt="" />
        <img className="art-piece family-accessories" src={assets.accessories} alt="" />
      </div>
    );
  }

  if (type === "story") {
    return (
      <div className="session-art" aria-hidden="true">
        <img className="art-bg" src={assets.cardBgTwo} alt="" />
        <img className="art-piece story-left-adult" src={assets.leftAdult} alt="" />
        <img className="art-piece story-right-adult" src={assets.rightAdult} alt="" />
        <img className="art-piece story-child" src={assets.child} alt="" />
        <img className="art-piece story-table" src={assets.tableTwo} alt="" />
        <img className="art-piece story-card-left" src={assets.leftStoryCard} alt="" />
        <img className="art-piece story-card-right" src={assets.rightStoryCard} alt="" />
        <img className="art-piece story-gesture" src={assets.childGesture} alt="" />
        <img className="art-piece story-table-cards" src={assets.tableCards} alt="" />
      </div>
    );
  }

  return (
    <div className="session-art" aria-hidden="true">
      <img className="art-bg" src={assets.cardBgTwo} alt="" />
      <img className="art-piece players-center" src={assets.centerPlayer} alt="" />
      <img className="art-piece players-left" src={assets.leftPlayer} alt="" />
      <img className="art-piece players-right" src={assets.rightPlayer} alt="" />
      <img className="art-piece players-table" src={assets.tableThree} alt="" />
      <img className="art-piece players-pieces" src={assets.gamePieces} alt="" />
      <img className="art-piece players-left-hand" src={assets.leftMovingHand} alt="" />
      <img className="art-piece players-right-hand" src={assets.rightMovingHand} alt="" />
    </div>
  );
}

function FigmaSessionArtwork() {
  return (
    <div className="figma-session-art" aria-hidden="true">
      <img className="figma-art-bg" src={assets.appScreenFrame} alt="" />
      <img className="figma-art-piece figma-adult" src={assets.appScreenAdult} alt="" />
      <img className="figma-art-piece figma-left-child" src={assets.appScreenLeftChild} alt="" />
      <img className="figma-art-piece figma-right-child" src={assets.appScreenRightChild} alt="" />
      <img className="figma-art-piece figma-table" src={assets.appScreenTable} alt="" />
      <img className="figma-art-piece figma-game-board" src={assets.appScreenGameBoard} alt="" />
      <img className="figma-art-piece figma-adult-hand" src={assets.appScreenAdultHand} alt="" />
      <img className="figma-art-piece figma-accessories" src={assets.appScreenAccessories} alt="" />
    </div>
  );
}

function FigmaInfoRow({
  icon,
  children,
  strong = false,
}: {
  icon: string;
  children: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div className={`figma-info-row ${strong ? "is-strong" : ""}`}>
      <img src={icon} alt="" />
      <span>{children}</span>
    </div>
  );
}

function FigmaStoreScreens() {
  return (
    <div className="store-screens">
      <article className="store-screen figma-app-screen figma-discover-screen">
        <header className="figma-discover-header">
          <img src={assets.appScreenLogo} alt="PATIO Play Real" />
          <strong>Mi grupo ↗</strong>
        </header>
        <div className="figma-screen-body">
          <div className="figma-location-picker">
            <span>⌖ Madrid · Chamberí</span>
            <strong>Cambiar</strong>
          </div>
          <h3>
            Hola, Ana.
            <br />
            ¿A qué jugamos?
          </h3>
          <div className="figma-preferences">
            <span>Para Los García</span>
            <span>Diciembre</span>
            <span>6–12 años</span>
          </div>
          <h4>Próximas sesiones</h4>
          <article className="figma-session-card">
            <FigmaSessionArtwork />
            <div className="figma-session-copy">
              <small>COOPERATIVOS · 6–12 AÑOS</small>
              <h5>Espacio Olavide</h5>
              <strong>Sábado en equipo</strong>
              <FigmaInfoRow icon={assets.appDiscoverCalendar} strong>
                Sáb 12 dic · 11:00–13:00
              </FigmaInfoRow>
              <FigmaInfoRow icon={assets.appDiscoverLocation}>A 800 m · Madrid</FigmaInfoRow>
              <FigmaInfoRow icon={assets.appDiscoverDice}>Dixit, Dobble…</FigmaInfoRow>
              <FigmaInfoRow icon={assets.appDiscoverUsers}>Cooperativa y guiada…</FigmaInfoRow>
              <FigmaInfoRow icon={assets.appDiscoverTicket} strong>
                6 plazas libres
              </FigmaInfoRow>
            </div>
          </article>
        </div>
        <nav className="figma-bottom-nav" aria-label="Navegación de la app">
          <div className="is-active">
            <img src={assets.appScreenSessions} alt="" />
            <span>Sesiones</span>
          </div>
          <div>
            <img src={assets.appScreenGames} alt="" />
            <span>Juegos</span>
          </div>
          <div>
            <img src={assets.appScreenProfile} alt="" />
            <span>Perfil</span>
          </div>
        </nav>
      </article>

      <article className="store-screen figma-app-screen figma-detail-screen">
        <header className="figma-detail-header">
          <span>←</span>
          <strong>Detalle de sesión</strong>
        </header>
        <div className="figma-detail-body">
          <FigmaSessionArtwork />
          <small>POP-UP · COOPERATIVOS · 6–12 AÑOS</small>
          <h3>Espacio Olavide</h3>
          <h4>Sábado en equipo</h4>
          <p>Dos horas de juegos y retos compartidos. Una persona dinamizadora os guía.</p>
          <div className="figma-detail-card">
            <FigmaInfoRow icon={assets.appDetailCalendar} strong>
              Sáb 12 dic · 11:00–13:00
            </FigmaInfoRow>
            <FigmaInfoRow icon={assets.appDetailUsers}>
              6 plazas libres · Adultos y peques juegan juntos
            </FigmaInfoRow>
          </div>
          <div className="figma-detail-card">
            <FigmaInfoRow icon={assets.appDetailDice} strong>
              Juegos disponibles
            </FigmaInfoRow>
            <strong className="figma-games">Dixit ↗　·　Dobble ↗　·　Hanabi ↗</strong>
            <span>Selección por edades · Reglas explicadas</span>
          </div>
          <div className="figma-detail-card compact">
            <FigmaInfoRow icon={assets.appDetailUsers} strong>
              Modalidad · Cooperativa y guiada
            </FigmaInfoRow>
          </div>
          <div className="figma-detail-card compact">
            <FigmaInfoRow icon={assets.appDetailTrophy} strong>
              Campeonatos del día
            </FigmaInfoRow>
          </div>
        </div>
        <div className="figma-detail-action">Elegir fecha y reservar　→</div>
      </article>

      <article className="store-screen figma-app-screen figma-confirm-screen">
        <header className="figma-confirm-header">
          <strong>¡Nos vemos pronto!</strong>
          <span>✓</span>
        </header>
        <div className="figma-confirm-body">
          <section className="figma-confirm-hero">
            <img src={assets.appScreenConfirmed} alt="" />
            <h3>
              Vuestra reserva
              <br />
              está confirmada.
            </h3>
            <strong>Pago completado con Apple Pay</strong>
          </section>
          <section className="figma-ticket">
            <div className="figma-ticket-brand">
              <img src={assets.appScreenTicketLogo} alt="PATIO Play Real" />
              <strong>ENTRADA DE GRUPO</strong>
            </div>
            <h4>Sábado en equipo</h4>
            <strong>Sáb 12 dic 2026 · 11:00–13:00</strong>
            <p>
              Espacio Olavide
              <br />
              Plaza de Olavide, 8 · Madrid
            </p>
            <p>Los García · Ana, Lucía y Mateo</p>
            <strong>1 adulto + 2 peques · Total pagado: 18 €</strong>
            <div className="figma-locator">
              <small>LOCALIZADOR</small>
              <strong>PATIO-1212-G4</strong>
              <span>Muéstralo al llegar. Nosotros ponemos los juegos.</span>
            </div>
          </section>
          <section className="figma-visit-note">
            <strong>Venid con ganas. Nada más.</strong>
            <span>Llega 10 minutos antes. Os ayudamos a elegir vuestro primer juego.</span>
          </section>
        </div>
        <div className="figma-confirm-action">Seguir descubriendo　→</div>
      </article>
    </div>
  );
}

function AppStorePage() {
  const [installState, setInstallState] = useState<"idle" | "loading" | "installed">("idle");
  const eventName = new URLSearchParams(window.location.search).get("evento");

  const handleInstall = () => {
    if (installState === "installed") {
      window.location.href = `${basePath}#sesiones`;
      return;
    }

    setInstallState("loading");
    window.setTimeout(() => setInstallState("installed"), 1600);
  };

  return (
    <div className="store-shell">
      <header className="store-topbar">
        <div className="store-topbar-inner">
          <a className="store-wordmark" href={appStorePath} aria-label="App Store, inicio">
            <span className="store-mark">
              <img src={assets.appStoreMark} alt="" />
            </span>
            <span>App Store</span>
          </a>
          <nav aria-label="Navegación de App Store">
            <a href="#descubre">Descubrir</a>
            <a href="#capturas">Apps</a>
            <a href="#valoraciones">Juegos</a>
          </nav>
          <label className="store-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" placeholder="Buscar" aria-label="Buscar en App Store" />
          </label>
        </div>
      </header>

      <main className="store-main">
        <a className="store-back" href={basePath}>
          ‹ Volver a PATIO
        </a>

        {eventName && (
          <div className="store-event-notice">
            <div>
              <strong>Continúa tu reserva en PATIO</strong>
              <span>{eventName}</span>
            </div>
            <span>Instala la app para consultar plazas y reservar.</span>
          </div>
        )}

        <section className="store-product" id="descubre">
          <div className="store-app-icon">
            <img src={assets.appIcon} alt="Icono de la app PATIO" />
          </div>
          <div className="store-product-copy">
            <p className="store-kicker">PATIO · PLAY REAL</p>
            <h1>PATIO: juega y conecta</h1>
            <p>Encuentra partidas cerca de ti</p>
            <a href="#desarrollador">PATIO Club</a>
          </div>
          <div className="store-install">
            <button
              type="button"
              className={`store-get-button ${installState === "loading" ? "is-loading" : ""}`}
              onClick={handleInstall}
              disabled={installState === "loading"}
            >
              {installState === "idle" && "Obtener"}
              {installState === "loading" && (
                <span className="store-progress" aria-label="Descargando" />
              )}
              {installState === "installed" && "Abrir"}
            </button>
            <span>Compras dentro de la app</span>
          </div>
        </section>

        <section className="store-facts" aria-label="Información de la aplicación">
          <div>
            <span>4,9</span>
            <strong aria-label="4,9 de 5 estrellas">★★★★★</strong>
            <small>128 valoraciones</small>
          </div>
          <div>
            <span>12+</span>
            <strong>Años</strong>
            <small>Edad</small>
          </div>
          <div>
            <span>#3</span>
            <strong>Estilo de vida</strong>
            <small>Categoría</small>
          </div>
          <div>
            <span>PATIO</span>
            <strong>Desarrollador</strong>
            <small>Club de juego</small>
          </div>
          <div>
            <span>ES</span>
            <strong>Español</strong>
            <small>Idioma</small>
          </div>
        </section>

        <section className="store-section" id="capturas">
          <div className="store-section-heading">
            <h2>Previsualización</h2>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector(".store-screens")
                  ?.scrollBy({ left: 330, behavior: "smooth" })
              }
            >
              Ver todo
            </button>
          </div>
          <FigmaStoreScreens />
          <div className="store-device-label">iPhone</div>
        </section>

        <section className="store-section store-description">
          <h2>Juega más. Conecta de verdad.</h2>
          <p>
            PATIO reúne sesiones de juegos de mesa para familias, amigos y grupos cerca de casa.
            Descubre encuentros, consulta los juegos y reserva tu plaza desde una sola app.
          </p>
          <p>
            No necesitas conocer las reglas: cada sesión está guiada para que solo tengas que venir
            con ganas de compartir.
          </p>
          <button type="button">más</button>
        </section>

        <section className="store-section store-updates">
          <div className="store-section-heading">
            <h2>Novedades</h2>
            <span>Versión 1.2.0</span>
          </div>
          <p>
            Estrenamos nuevas sesiones, una reserva más rápida y recomendaciones para encontrar tu
            próxima partida.
          </p>
        </section>

        <section className="store-section" id="valoraciones">
          <div className="store-section-heading">
            <h2>Valoraciones y reseñas</h2>
            <button type="button">Ver todo</button>
          </div>
          <div className="store-ratings">
            <div className="store-rating-total">
              <strong>4,9</strong>
              <span>de 5</span>
            </div>
            <div className="store-rating-bars">
              {[100, 92, 28, 10, 4].map((width, index) => (
                <div key={width}>
                  <span>{"★".repeat(5 - index)}</span>
                  <i>
                    <b style={{ width: `${width}%` }} />
                  </i>
                </div>
              ))}
              <small>128 valoraciones</small>
            </div>
          </div>
          <div className="store-reviews">
            <article>
              <div>
                <strong>Un plan diferente</strong>
                <span>★★★★★</span>
              </div>
              <small>mariajuega · 12/11/2025</small>
              <p>
                Muy fácil encontrar una sesión y la persona que guiaba el juego fue encantadora.
              </p>
            </article>
            <article>
              <div>
                <strong>Ideal para ir en familia</strong>
                <span>★★★★★</span>
              </div>
              <small>FamiliaEnMesa · 08/11/2025</small>
              <p>Reservamos en dos minutos y los niños ya quieren volver el próximo sábado.</p>
            </article>
          </div>
        </section>

        <section className="store-section store-privacy">
          <div className="store-section-heading">
            <h2>Privacidad de la app</h2>
            <button type="button">Ver detalles</button>
          </div>
          <p>
            El desarrollador, PATIO Club, ha indicado que las prácticas de privacidad pueden incluir
            la gestión de los datos descritos a continuación.
          </p>
          <div className="privacy-cards">
            <article>
              <span aria-hidden="true">◇</span>
              <strong>Datos vinculados contigo</strong>
              <p>Contacto e identificadores</p>
            </article>
            <article>
              <span aria-hidden="true">○</span>
              <strong>Datos no vinculados contigo</strong>
              <p>Uso y diagnósticos</p>
            </article>
          </div>
        </section>

        <section className="store-section store-info" id="desarrollador">
          <h2>Información</h2>
          <dl>
            <div>
              <dt>Proveedor</dt>
              <dd>PATIO Club</dd>
            </div>
            <div>
              <dt>Tamaño</dt>
              <dd>48,2 MB</dd>
            </div>
            <div>
              <dt>Categoría</dt>
              <dd>Estilo de vida</dd>
            </div>
            <div>
              <dt>Compatibilidad</dt>
              <dd>Requiere iOS 16.0 o posterior</dd>
            </div>
            <div>
              <dt>Idiomas</dt>
              <dd>Español e inglés</dd>
            </div>
            <div>
              <dt>Edad</dt>
              <dd>12+</dd>
            </div>
          </dl>
        </section>

        <div className="store-install-status" aria-live="polite">
          {installState === "loading" && "Descargando PATIO…"}
          {installState === "installed" && "PATIO se ha instalado correctamente."}
        </div>
      </main>

      <footer className="store-footer">
        <div>
          <span>Copyright © 2025 PATIO Club.</span>
          <nav aria-label="Enlaces legales">
            <a href={basePath}>Privacidad</a>
            <a href={basePath}>Condiciones de uso</a>
            <a href={basePath}>Soporte</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="nav container">
        <a href="#inicio" aria-label="PATIO, inicio" onClick={closeMenu}>
          <img className="brand-logo" src={assets.logo} alt="PATIO Play Real" />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <a href="#sesiones" onClick={closeMenu}>
            Sesiones
          </a>
          <a href="#como-funciona" onClick={closeMenu}>
            Cómo funciona
          </a>
          <a href="#sobre-patio" onClick={closeMenu}>
            Sobre PATIO
          </a>
          <a className="button button-dark nav-cta" href={appStorePath}>
            Descarga la app ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero container" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">UN CLUB PARA JUGAR Y CONECTAR</p>
            <h1>
              Más juego.
              <br />
              Más encuentros.
              <br />
              Más conexión.
            </h1>
            <p className="hero-description">
              Con amigos o en familia: descubre juegos, comparte risas y conoce gente. Te enseñamos
              a jugar.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href={appStorePath}>
                Descargar en App Store ↗
              </a>
              <a className="text-link" href="#sesiones">
                Explorar sesiones ↓
              </a>
            </div>
            <p className="hero-note">Con amigos, en familia o en grupo. Cerca de casa.</p>
          </div>
          <div className="hero-visual">
            <div className="hero-art">
              <img src={assets.hero} alt="Una familia jugando junta alrededor de una mesa" />
            </div>
            <div className="play-note">
              Menos scroll.
              <br />
              Más partida.
            </div>
          </div>
        </section>

        <section className="benefits" id="sobre-patio">
          <div className="container benefits-grid">
            <article>
              <h2>Jugar, sin complicarse.</h2>
              <p>
                Te explicamos las reglas. Tú solo
                <br className="desktop-break" /> trae las ganas de pasarlo bien.
              </p>
            </article>
            <article>
              <h2>Un plan para compartir.</h2>
              <p>
                Con amigos, en familia o en grupo.
                <br className="desktop-break" /> La mesa es el punto de encuentro.
              </p>
            </article>
            <article>
              <h2>Conecta cerca de casa.</h2>
              <p>
                Descubre espacios de tu barrio
                <br className="desktop-break" /> y conoce gente jugando.
              </p>
            </article>
          </div>
        </section>

        <section className="sessions-section" id="sesiones">
          <div className="container">
            <p className="eyebrow">SESIONES · MADRID</p>
            <h2 className="section-title">Encuentra tu próxima partida.</h2>
            <p className="section-intro">Todos los encuentros, en un mismo lugar. Elige el tuyo.</p>
            <div className="sessions-grid">
              {sessions.map((session) => (
                <article className="session-card" key={session.name}>
                  <SessionArtwork type={session.art} />
                  <div className="session-content">
                    <p className="session-category">{session.category}</p>
                    <h3>{session.name}</h3>
                    <p className="session-title">{session.title}</p>
                    <p className="session-date">{session.date}</p>
                    <p>{session.detail}</p>
                    <p>{session.availability}</p>
                    <a
                      className="session-link"
                      href={`${appStorePath}?evento=${encodeURIComponent(session.name)}`}
                    >
                      Consultar en la app ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="sessions-footnote">
              Consulta todos los detalles y reserva tu plaza desde la app de PATIO.
            </p>
          </div>
        </section>

        <section className="steps-section" id="como-funciona">
          <div className="container">
            <p className="eyebrow">DE LA APP A LA MESA</p>
            <h2 className="section-title">Un buen plan empieza así.</h2>
            <div className="steps-grid">
              <article>
                <div className="step-heading">
                  <span>01</span>
                  <h3>Crea tu grupo</h3>
                </div>
                <p>
                  Crea tu cuenta de adulto y añade
                  <br className="desktop-break" /> a las personas con las que jugarás.
                </p>
              </article>
              <article>
                <div className="step-heading">
                  <span>02</span>
                  <h3>Encuentra una sesión</h3>
                </div>
                <p>
                  Explora los encuentros y consulta
                  <br className="desktop-break" /> los juegos, la fecha y el lugar.
                </p>
              </article>
              <article>
                <div className="step-heading">
                  <span>03</span>
                  <h3>Reserva y ven a jugar</h3>
                </div>
                <p>
                  Elige quién viene, confirma la reserva
                  <br className="desktop-break" /> y disfruta. Las reglas las ponemos nosotros.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="download-section" id="descarga">
          <div className="container download-grid">
            <div>
              <p className="eyebrow eyebrow-yellow">PATIO. PLAY REAL.</p>
              <h2>
                Tu próxima conexión
                <br />
                empieza jugando.
              </h2>
              <p>
                Descubre sesiones, reúne a tu grupo y reserva.
                <br className="desktop-break" /> Todo en la app. Lo mejor pasa alrededor de la mesa.
              </p>
            </div>
            <div className="download-card">
              <img src={assets.ctaLogo} alt="PATIO Play Real" />
              <h3>Nos vemos en la mesa.</h3>
              <a className="button button-dark download-button" href={appStorePath}>
                Descargar en
                <br />
                App Store ↗
              </a>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="container faq-grid">
            <div>
              <h2 className="section-title">Antes de jugar…</h2>
              <p>
                Lo importante es venir
                <br />
                con ganas de compartir.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article
                  className={`faq-item ${openFaq === index ? "is-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-symbol" aria-hidden="true">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-content">
          <a href="#inicio" aria-label="Volver al inicio">
            <img className="brand-logo" src={assets.logo} alt="PATIO Play Real" />
          </a>
          <p>Un club para jugar y conectar.</p>
          <nav aria-label="Navegación del pie">
            <a href="#sesiones">Sesiones</a>
            <a href={appStorePath}>App Store ↗</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === appStorePath.replace(/\/+$/, "") ? <AppStorePage /> : <LandingPage />;
}
