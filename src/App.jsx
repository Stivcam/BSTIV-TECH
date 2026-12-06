
import { useEffect, useRef, useState } from "react";
import "./App.css";

import lumiereImage from "./assets/lumiere.png";
import tejidosImage from "./assets/tejidos-ansadi.png";

const WHATSAPP = "573224413532";
const EMAIL = "bstivsoftware@gmail.com";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const services = [
  {
    number: "01",
    title: "Desarrollo web",
    description:
      "Páginas web modernas, rápidas y diseñadas para convertir visitantes en oportunidades.",
    tag: "PRESENCIA DIGITAL",
    message:
      "Hola, BSTIV SOFTWARE. Quiero información sobre el servicio de desarrollo web.",
  },
  {
    number: "02",
    title: "Experiencias digitales",
    description:
      "Diseñamos experiencias visuales e interactivas que hacen que una marca sea difícil de olvidar.",
    tag: "DISEÑO E INTERACCIÓN",
    message:
      "Hola, BSTIV SOFTWARE. Quiero información sobre experiencias digitales.",
  },
  {
    number: "03",
    title: "Soluciones de software",
    description:
      "Creamos herramientas digitales que ayudan a organizar, automatizar y mejorar procesos.",
    tag: "SOFTWARE A MEDIDA",
    message:
      "Hola, BSTIV SOFTWARE. Quiero información sobre soluciones de software.",
  },
  {
    number: "04",
    title: "Soporte tecnológico",
    description:
      "Acompañamiento técnico para mantener tus herramientas y sistemas funcionando.",
    tag: "TECNOLOGÍA Y SOPORTE",
    message:
      "Hola, BSTIV SOFTWARE. Quiero información sobre soporte tecnológico.",
  },
];

const projects = [
  {
    number: "01",
    name: "LUMIÈRE",
    category: "E-COMMERCE · JOYERÍA",
    description:
      "Una experiencia digital elegante para una marca de joyería, con una identidad visual enfocada en el producto.",
    image: lumiereImage,
    url: "https://lumiere-joyeria.vercel.app/",
    color: "green",
  },
  {
    number: "02",
    name: "TEJIDOS ANSADI",
    category: "MARCA · CATÁLOGO DIGITAL",
    description:
      "Una vitrina digital que presenta productos, identidad y estilo de marca en una experiencia clara.",
    image: tejidosImage,
    url: "https://tejidos-ansadi.vercel.app/",
    color: "purple",
  },
];

const businessTypes = ["Café", "Moda", "Tecnología", "Belleza", "Otros"];
const styles = ["Elegante", "Vibrante", "Minimalista"];
const functionalities = ["Catálogo", "Reservas", "Tienda online"];

const backgrounds = [
  { name: "Negro", value: "#101216", text: "#f5f5f5", muted: "#a1a1aa" },
  { name: "Azul noche", value: "#0b1727", text: "#f4f7fb", muted: "#9aabc0" },
  { name: "Blanco", value: "#f5f5f2", text: "#17202a", muted: "#68717b" },
  { name: "Gris", value: "#292d33", text: "#f5f5f5", muted: "#b0b6bf" },
  { name: "Crema", value: "#eee7d8", text: "#28251f", muted: "#756e62" },
];

const identityColors = [
  { name: "Verde", value: "#0fa78a" },
  { name: "Morado", value: "#8d5cf6" },
  { name: "Azul", value: "#3987ff" },
  { name: "Dorado", value: "#c49a45" },
  { name: "Rojo", value: "#e05252" },
  { name: "Rosa", value: "#e56ba8" },
];

const WOLF_VIDEO_RATE = 0.6;

function Reveal({ children, className = "" }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      element.classList.add("visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introPhase, setIntroPhase] = useState("wolf");
  const [menuOpen, setMenuOpen] = useState(false);

  const wolfVideoRef = useRef(null);
  const wolfAudioRef = useRef(null);
  const soundAttemptedRef = useRef(false);

  const [business, setBusiness] = useState("Café");
  const [otherBusiness, setOtherBusiness] = useState("");
  const [style, setStyle] = useState("Elegante");
  const [functionality, setFunctionality] = useState("Catálogo");

  const [selectedBackground, setSelectedBackground] = useState(
    backgrounds[0]
  );
  const [selectedIdentity, setSelectedIdentity] = useState(
    identityColors[0]
  );

  useEffect(() => {
    document.body.style.overflow = introVisible ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [introVisible]);

  const handleWolfVideoPlay = async () => {
    if (soundAttemptedRef.current) return;

    soundAttemptedRef.current = true;

    const audio = wolfAudioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    audio.playbackRate = 1;
    audio.volume = 1;

    try {
      await audio.play();
    } catch {
      // El navegador puede bloquear el audio automático.
    }
  };

  const handleWolfVideoEnd = () => {
    const audio = wolfAudioRef.current;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    setIntroPhase("brand");
  };

  useEffect(() => {
    if (introPhase !== "brand") return;

    const timer = window.setTimeout(() => {
      setIntroVisible(false);
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [introPhase]);

  useEffect(() => {
    return () => {
      if (wolfVideoRef.current) wolfVideoRef.current.pause();
      if (wolfAudioRef.current) wolfAudioRef.current.pause();
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const navItems = [
    ["Inicio", "#inicio"],
    ["Nosotros", "#nosotros"],
    ["Servicios", "#servicios"],
    ["Laboratorio", "#laboratorio"],
    ["Proyectos", "#proyectos"],
    ["Proceso", "#proceso"],
    ["Contacto", "#contacto"],
  ];

  const businessName =
    business === "Otros" ? otherBusiness.trim() || "Otro negocio" : business;

  const previewStyle = {
    "--preview-bg": selectedBackground.value,
    "--preview-text": selectedBackground.text,
    "--preview-muted": selectedBackground.muted,
    "--preview-accent": selectedIdentity.value,
    "--preview-glow": `${selectedIdentity.value}25`,
    "--preview-border": `${selectedIdentity.value}55`,
  };

  const sendConcept = () => {
    if (business === "Otros" && !otherBusiness.trim()) return;

    const message = [
      "Hola, BSTIV SOFTWARE. Quiero explorar una idea para mi negocio.",
      "",
      `Tipo de negocio: ${businessName}`,
      `Estilo visual: ${style}`,
      `Funcionalidad principal: ${functionality}`,
      `Fondo de página: ${selectedBackground.name} (${selectedBackground.value})`,
      `Color de identidad: ${selectedIdentity.name} (${selectedIdentity.value})`,
      "",
      "Me gustaría recibir información y conocer cómo podemos hacerlo realidad.",
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {introVisible && (
        <div className={`cinematic-intro cinematic-intro-${introPhase}`}>
          <div className="intro-grid" />

          <audio
            ref={wolfAudioRef}
            src="/sounds/lobo-rugido.mp3"
            preload="auto"
          />

          {introPhase === "wolf" && (
            <div className="intro-wolf-scene">
              <video
                ref={wolfVideoRef}
                className="intro-wolf-video"
                src="/videos/lobo-bstiv-hd.mp4"
                autoPlay
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={(event) => {
                  event.currentTarget.playbackRate = WOLF_VIDEO_RATE;
                }}
                onPlay={handleWolfVideoPlay}
                onEnded={handleWolfVideoEnd}
              />

              <div className="intro-wolf-overlay" />

              <div className="intro-wolf-caption">
                <span>BSTIV SOFTWARE PRESENTS</span>
                <h1>THE DIGITAL WOLF</h1>
                <div className="intro-wolf-line" />
              </div>
            </div>
          )}

          {introPhase === "brand" && (
            <div className="intro-content intro-brand-reveal">
              <div className="intro-logo-wrap">
                <img src="/bstiv-logo.jpeg" alt="BSTIV SOFTWARE" />
              </div>
              <span className="intro-overline">
                INDEPENDENT DIGITAL STUDIO
              </span>
              <h1>BSTIV SOFTWARE</h1>
              <p>WE BUILD WHAT COMES NEXT.</p>
              <div className="intro-brand-accent">
                <span />
              </div>
            </div>
          )}

          <span className="intro-corner">
            BSTIV® — DIGITAL EXPERIENCE
          </span>
        </div>
      )}

      <header className="site-header">
        <a
          href="#inicio"
          className="brand"
          aria-label="BSTIV SOFTWARE - Inicio"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/bstiv-logo.jpeg" alt="" />
          <span>
            BSTIV <b>SOFTWARE</b>
          </span>
        </a>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`main-nav ${menuOpen ? "menu-open" : ""}`}
        >
          {navItems.map(([label, href], index) => (
            <a
              key={href}
              href={href}
              className={index === 0 ? "nav-home" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-contact"
            href={whatsappLink(
              "Hola, BSTIV SOFTWARE. Quiero hablar sobre un proyecto."
            )}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Hablemos <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="hero-grid" />

          <div className="hero-content">
            <Reveal>
              <div className="hero-kicker">
                <span className="status-dot" />
                ESTUDIO DE DESARROLLO DIGITAL
                <span className="kicker-line" />
                COLOMBIA
              </div>
            </Reveal>

            <Reveal className="hero-title-wrap">
              <h1>
                NO SE TRATA DE
                <br />
                ESTAR EN INTERNET.
                <br />
                <span>SE TRATA DE DESTACAR.</span>
              </h1>
            </Reveal>

            <Reveal>
              <p className="hero-description">
                Transformamos ideas en experiencias digitales. Diseñamos,
                desarrollamos y construimos soluciones para marcas que quieren
                ir más allá.
              </p>
            </Reveal>

            <Reveal>
              <div className="hero-actions">
                <a className="button-primary" href="#proyectos">
                  EXPLORAR PROYECTOS <span>↗</span>
                </a>
                <a className="button-text" href="#servicios">
                  DESCUBRIR LO QUE HACEMOS <span>↓</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="hero-bottom">
            <span>ESTRATEGIA · DISEÑO · TECNOLOGÍA</span>
            <a href="#nosotros">DESLIZA PARA EXPLORAR ↓</a>
            <span>BOGOTÁ, COLOMBIA</span>
          </div>
          <div className="hero-index">01 / 07</div>
        </section>

        <section className="manifesto-section section-pad" id="nosotros">
          <div className="manifesto-side">
            <span className="eyebrow">01 — QUIÉNES SOMOS</span>
            <span className="vertical-note">THINK DIFFERENT. BUILD BETTER.</span>
          </div>

          <div className="manifesto-main">
            <Reveal>
              <span className="eyebrow">NO SOMOS UNA FÁBRICA DE PÁGINAS.</span>
              <h2>
                SOMOS EL EQUIPO
                <br />
                DETRÁS DE TU
                <br />
                <span>PRÓXIMA EVOLUCIÓN.</span>
              </h2>
              <p>
                En BSTIV SOFTWARE creemos que la tecnología debe tener
                propósito. Cada proyecto es una oportunidad para crear algo
                útil, memorable y diferente.
              </p>
              <a className="text-link" href="#contacto">
                CONSTRUYAMOS ALGO JUNTOS <span>↗</span>
              </a>
            </Reveal>
          </div>

          <div className="manifesto-decoration">B</div>
        </section>

        <section className="services-section section-pad" id="servicios">
          <Reveal>
            <SectionHeading
              eyebrow="02 — LO QUE HACEMOS"
              title={
                <>
                  IDEAS QUE SE
                  <br />
                  <span>CONVIERTEN EN REALIDAD.</span>
                </>
              }
              description="Combinamos diseño, estrategia y tecnología para crear soluciones que impulsan negocios."
            />
          </Reveal>

          <div className="services-list">
            {services.map((service) => (
              <Reveal key={service.number}>
                <a
                  className="service-item service-link"
                  href={whatsappLink(service.message)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="service-number">{service.number}</span>
                  <div className="service-copy">
                    <span className="service-tag">{service.tag}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="service-action">
                      CONSULTAR ESTE SERVICIO <b>↗</b>
                    </span>
                  </div>
                  <span className="service-arrow">↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="lab-section section-pad" id="laboratorio">
          <div className="lab-background-mark">LAB</div>

          <Reveal>
            <SectionHeading
              eyebrow="03 — BSTIV LABORATORY"
              title={
                <>
                  TU IDEA.
                  <br />
                  <span>NUESTRA SIGUIENTE CREACIÓN.</span>
                </>
              }
              description="Imagina cómo podría verse tu negocio en el mundo digital. Personaliza su estilo, sus colores y observa el resultado en tiempo real."
            />
          </Reveal>

          <div className="lab-layout">
            <Reveal className="lab-controls">
              <div className="lab-step">
                <span>01</span>
                <div>
                  <h3>¿QUÉ TIPO DE NEGOCIO TIENES?</h3>
                  <div className="choice-grid">
                    {businessTypes.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className={business === item ? "choice active" : "choice"}
                        onClick={() => setBusiness(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  {business === "Otros" && (
                    <div className="other-business-field">
                      <label htmlFor="other-business">
                        CUÉNTANOS QUÉ TIPO DE NEGOCIO ES
                      </label>
                      <input
                        id="other-business"
                        type="text"
                        value={otherBusiness}
                        onChange={(event) =>
                          setOtherBusiness(event.target.value)
                        }
                        placeholder="Ej. Restaurante, gimnasio, inmobiliaria..."
                        maxLength={70}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="lab-step">
                <span>02</span>
                <div>
                  <h3>¿QUÉ ESTILO TE REPRESENTA?</h3>
                  <div className="choice-grid">
                    {styles.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className={style === item ? "choice active" : "choice"}
                        onClick={() => setStyle(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lab-step">
                <span>03</span>
                <div>
                  <h3>¿QUÉ NECESITAS?</h3>
                  <div className="choice-grid">
                    {functionalities.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className={
                          functionality === item ? "choice active" : "choice"
                        }
                        onClick={() => setFunctionality(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lab-step lab-color-step">
                <span>04</span>
                <div>
                  <h3>ELIGE EL FONDO DE TU PÁGINA</h3>
                  <p className="lab-option-description">
                    Selecciona la base visual de tu sitio web.
                  </p>

                  <div className="color-options">
                    {backgrounds.map((item) => (
                      <button
                        type="button"
                        key={item.name}
                        className={`color-option ${
                          selectedBackground.name === item.name ? "selected" : ""
                        }`}
                        onClick={() => setSelectedBackground(item)}
                        aria-label={`Fondo ${item.name}`}
                        aria-pressed={selectedBackground.name === item.name}
                      >
                        <span
                          className="color-swatch"
                          style={{ backgroundColor: item.value }}
                        />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lab-step lab-color-step">
                <span>05</span>
                <div>
                  <h3>ELIGE TU COLOR DE IDENTIDAD</h3>
                  <p className="lab-option-description">
                    Este color destacará botones, detalles y elementos de tu marca.
                  </p>

                  <div className="color-options identity-options">
                    {identityColors.map((item) => (
                      <button
                        type="button"
                        key={item.name}
                        className={`color-option ${
                          selectedIdentity.name === item.name ? "selected" : ""
                        }`}
                        onClick={() => setSelectedIdentity(item)}
                        aria-label={`Color de identidad ${item.name}`}
                        aria-pressed={selectedIdentity.name === item.name}
                      >
                        <span
                          className="color-swatch"
                          style={{ backgroundColor: item.value }}
                        />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="button-primary lab-submit"
                onClick={sendConcept}
                disabled={business === "Otros" && !otherBusiness.trim()}
              >
                ENVIAR MI IDEA POR WHATSAPP <span>↗</span>
              </button>

              {business === "Otros" && !otherBusiness.trim() && (
                <p className="lab-hint">
                  Escribe el tipo de negocio para continuar.
                </p>
              )}
            </Reveal>

            <Reveal className="lab-preview-wrap">
              <div className="lab-preview">
                <div className="preview-top">
                  <span>BSTIV / CONCEPT GENERATOR</span>
                  <span className="preview-live">
                    <i /> LIVE PREVIEW
                  </span>
                </div>

                <div className="preview-screen" style={previewStyle}>
                  <div className="preview-cross">+</div>
                  <span className="preview-label">
                    YOUR NEXT DIGITAL CHAPTER
                  </span>
                  <div className="preview-symbol">B.</div>
                  <h3>{businessName.toUpperCase()}</h3>
                  <span className="preview-subtitle">
                    {style.toUpperCase()} EXPERIENCE
                  </span>
                  <div className="preview-line" />
                  <span className="preview-function">
                    {functionality.toUpperCase()}
                  </span>

                  <div className="preview-demo-button">
                    EXPLORAR <span>↗</span>
                  </div>
                </div>

                <div className="preview-bottom">
                  <span>CONCEPT 001</span>
                  <span>MADE TO STAND OUT.</span>
                </div>
              </div>

              <div className="preview-selected-colors">
                <span>
                  FONDO: <b>{selectedBackground.name}</b>
                </span>
                <span>
                  IDENTIDAD: <b>{selectedIdentity.name}</b>
                </span>
              </div>

              <p className="preview-disclaimer">
                VISTA CONCEPTUAL · LA PROPUESTA FINAL SE DISEÑA A MEDIDA.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="projects-section section-pad" id="proyectos">
          <Reveal>
            <SectionHeading
              eyebrow="04 — TRABAJO SELECCIONADO"
              title={
                <>
                  MENOS PROMESAS.
                  <br />
                  <span>MÁS EXPERIENCIAS.</span>
                </>
              }
              description="Explora algunos de los proyectos digitales que hemos construido."
            />
          </Reveal>

          <div className="projects-grid">
            {projects.map((project) => (
              <Reveal key={project.number} className="project-card">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`project-image project-${project.color}`}
                >
                  <img src={project.image} alt={`Proyecto ${project.name}`} />
                  <span className="project-open">VER PROYECTO ↗</span>
                </a>
                <div className="project-info">
                  <span className="project-number">{project.number}</span>
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <a href={project.url} target="_blank" rel="noreferrer">
                      EXPLORAR PROYECTO <span>↗</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="development-note">
            <span className="development-pulse" />
            <div>
              <span>EN CONSTRUCCIÓN</span>
              <p>
                BSTIV INVENTORY — Una solución de software para la gestión
                inteligente de inventarios. Actualmente en desarrollo.
              </p>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="proceso">
          <Reveal>
            <SectionHeading
              eyebrow="05 — CÓMO LO HACEMOS"
              title={
                <>
                  DE LA IDEA
                  <br />
                  <span>AL SIGUIENTE NIVEL.</span>
                </>
              }
              description="Un proceso claro, colaborativo y enfocado en construir algo que realmente aporte."
            />
          </Reveal>

          <div className="process-grid">
            {[
              [
                "01",
                "Escuchamos",
                "Entendemos tu negocio, tus objetivos y el problema que quieres resolver.",
              ],
              [
                "02",
                "Diseñamos",
                "Definimos la dirección visual y la experiencia que tendrá tu solución.",
              ],
              [
                "03",
                "Construimos",
                "Desarrollamos, probamos y damos forma a cada detalle del proyecto.",
              ],
              [
                "04",
                "Lanzamos",
                "Ponemos tu proyecto en marcha y te acompañamos en el siguiente paso.",
              ],
            ].map(([number, title, description]) => (
              <Reveal key={number} className="process-card">
                <span>{number}</span>
                <div className="process-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="contact-section section-pad" id="contacto">
          <div className="contact-glow" />
          <Reveal>
            <span className="eyebrow">
              06 — EL SIGUIENTE PASO COMIENZA AQUÍ
            </span>
            <h2>
              ¿Y SI HACEMOS
              <br />
              <span>ALGO INCREÍBLE?</span>
            </h2>
            <p>
              Cuéntanos tu idea. Nosotros ponemos la creatividad, la estrategia
              y la tecnología para llevarla más lejos.
            </p>
            <div className="contact-actions">
              <a
                className="button-primary"
                href={whatsappLink(
                  "Hola, BSTIV SOFTWARE. Quiero conversar sobre un proyecto."
                )}
                target="_blank"
                rel="noreferrer"
              >
                HABLEMOS POR WHATSAPP <span>↗</span>
              </a>
              <a className="button-outline" href={`mailto:${EMAIL}`}>
                ESCRÍBENOS UN CORREO <span>↗</span>
              </a>
            </div>
          </Reveal>
          <span className="contact-watermark">BSTIV</span>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#inicio" className="footer-brand">
          <img src="/bstiv-logo.jpeg" alt="BSTIV SOFTWARE" />
          <span>
            BSTIV <b>SOFTWARE</b>
          </span>
        </a>
        <span className="footer-tagline">THE DIGITAL WOLF.</span>
        <div className="footer-links">
          <a href={`mailto:${EMAIL}`}>EMAIL ↗</a>
          <a
            href={whatsappLink("Hola, BSTIV SOFTWARE.")}
            target="_blank"
            rel="noreferrer"
          >
            WHATSAPP ↗
          </a>
        </div>
        <span className="footer-copy">
          © {new Date().getFullYear()} BSTIV SOFTWARE. TODOS LOS DERECHOS
          RESERVADOS.
        </span>
      </footer>
    </>
  );
}
