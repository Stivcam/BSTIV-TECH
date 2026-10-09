
import "./App.css";
import lumiereImage from "./assets/lumiere.png";
import tejidosAnsadiImage from "./assets/tejidos-ansadi.png";

const whatsappNumber = "573224413532";

function openWhatsApp(message) {
  const encodedMessage = encodeURIComponent(message);

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
    "_blank"
  );
}

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#inicio" className="logo">
            <img
              src="/bstiv-logo.svg"
              alt="BSTIV Tech"
              className="bstiv-logo"
            />
            <span className="logo-text">BSTIV TECH</span>
          </a>

          <nav className="nav-links">
            <a href="#servicios">Servicios</a>
            <a href="#portafolio">Portafolio</a>
            <a href="#proceso">Proceso</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <button
            className="nav-button"
            onClick={() =>
              openWhatsApp(
                "Hola BSTIV, quiero cotizar una solución digital para mi negocio."
              )
            }
          >
            Cotizar
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <div className="hero-copy">
              <span className="hero-badge">
                SOLUCIONES DIGITALES PARA NEGOCIOS
              </span>

              <h1>
                Tu negocio merece una
                <span> presencia digital profesional.</span>
              </h1>

              <p>
                Creamos páginas web, catálogos digitales y soluciones en
                Excel para ayudarte a mostrar tu negocio, organizarlo y
                recibir más clientes por WhatsApp.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() =>
                    openWhatsApp(
                      "Hola BSTIV, quiero conocer sus servicios y precios."
                    )
                  }
                >
                  Quiero cotizar
                </button>

                <a href="#portafolio" className="secondary-button">
                  Ver proyectos
                </a>
              </div>

              <div className="hero-trust">
                <div>
                  <strong>✓</strong>
                  Atención personalizada
                </div>

                <div>
                  <strong>✓</strong>
                  Precios claros
                </div>

                <div>
                  <strong>✓</strong>
                  Comunicación directa
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="browser-card">
                <div className="browser-top">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="browser-content">
                  <div className="browser-logo">BSTIV</div>
                  <div className="browser-title">
                    Soluciones digitales
                  </div>
                  <div className="browser-line"></div>
                  <div className="browser-line short"></div>
                  <div className="browser-button">COTIZAR</div>
                </div>
              </div>

              <div className="floating-card floating-web">
                <strong>WEB</strong>
                <span>Presencia profesional</span>
              </div>

              <div className="floating-card floating-contact">
                <strong>WA</strong>
                <span>Contacto directo</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="section-heading">
            <span className="section-label">SERVICIOS</span>
            <h2>Soluciones simples para problemas reales.</h2>
            <p>
              No necesitas una solución complicada. Necesitas una herramienta
              que realmente le sirva a tu negocio.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon">01</div>
              <h3>Páginas web</h3>
              <p>
                Sitios modernos y adaptables para presentar tu negocio,
                productos, servicios y formas de contacto.
              </p>
              <strong>Desde $149.900</strong>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, estoy interesado en una página web para mi negocio."
                  )
                }
              >
                Cotizar →
              </button>
            </article>

            <article className="service-card">
              <div className="service-icon">02</div>
              <h3>Catálogos digitales</h3>
              <p>
                Muestra tus productos de forma organizada y permite que
                tus clientes contacten directamente por WhatsApp.
              </p>
              <strong>Desde $79.900</strong>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, estoy interesado en un catálogo digital para mi negocio."
                  )
                }
              >
                Cotizar →
              </button>
            </article>

            <article className="service-card">
              <div className="service-icon">03</div>
              <h3>Excel para negocios</h3>
              <p>
                Plantillas para organizar inventario, ventas, clientes,
                gastos y otros procesos de tu negocio.
              </p>
              <strong>Desde $79.900</strong>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, estoy interesado en una plantilla de Excel para mi negocio."
                  )
                }
              >
                Cotizar →
              </button>
            </article>
          </div>
        </section>

        <section className="section solution-section">
          <div className="section-heading">
            <span className="section-label">
              ¿QUÉ NECESITA TU NEGOCIO?
            </span>
            <h2>Elige lo que quieres solucionar.</h2>
          </div>

          <div className="solution-grid">
            <article className="solution-card">
              <span className="solution-number">01</span>
              <h3>Quiero mostrar mis productos</h3>
              <p>
                Un catálogo digital organizado para que tus clientes
                puedan conocer tus productos y contactarte.
              </p>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, quiero mostrar mis productos mediante un catálogo digital."
                  )
                }
              >
                Quiero un catálogo →
              </button>
            </article>

            <article className="solution-card">
              <span className="solution-number">02</span>
              <h3>Quiero una página profesional</h3>
              <p>
                Una página web para presentar tu negocio de manera
                profesional y generar confianza.
              </p>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, quiero una página web profesional para mi negocio."
                  )
                }
              >
                Quiero una página →
              </button>
            </article>

            <article className="solution-card">
              <span className="solution-number">03</span>
              <h3>Quiero organizar mi negocio</h3>
              <p>
                Herramientas en Excel para controlar información,
                inventario, ventas y procesos.
              </p>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, quiero organizar mejor mi negocio con una herramienta en Excel."
                  )
                }
              >
                Quiero organizarlo →
              </button>
            </article>
          </div>
        </section>

        <section className="section pricing-section">
          <div className="section-heading">
            <span className="section-label">PRECIOS DE LANZAMIENTO</span>
            <h2>Empieza con una solución que se ajuste a tu negocio.</h2>
            <p>
              Precios iniciales para proyectos sencillos. Si necesitas
              algo diferente, podemos revisar tu caso y cotizarlo.
            </p>
          </div>

          <div className="pricing-grid">
            <article className="pricing-card">
              <span className="pricing-tag">CATÁLOGO</span>
              <h3>Catálogo digital</h3>
              <div className="price">$79.900</div>
              <p>
                Ideal para pequeños negocios que quieren mostrar sus
                productos de manera organizada.
              </p>
              <ul>
                <li>✓ Diseño adaptable</li>
                <li>✓ Productos organizados</li>
                <li>✓ Botón de WhatsApp</li>
                <li>✓ Enlace para compartir</li>
              </ul>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, quiero cotizar el catálogo digital de $79.900."
                  )
                }
              >
                Solicitar catálogo →
              </button>
            </article>

            <article className="pricing-card pricing-featured">
              <span className="pricing-tag">MÁS SOLICITADO</span>
              <h3>Página web</h3>
              <div className="price">$149.900</div>
              <p>
                Una presencia digital profesional para mostrar tu negocio,
                servicios y formas de contacto.
              </p>
              <ul>
                <li>✓ Diseño profesional</li>
                <li>✓ Adaptable a celular</li>
                <li>✓ Sección de servicios</li>
                <li>✓ Botón de WhatsApp</li>
                <li>✓ Publicación online</li>
              </ul>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, quiero cotizar la página web de $149.900."
                  )
                }
              >
                Quiero mi página →
              </button>
            </article>

            <article className="pricing-card">
              <span className="pricing-tag">PERSONALIZADA</span>
              <h3>Web personalizada</h3>
              <div className="price">Desde $249.900</div>
              <p>
                Para negocios que necesitan una página con más contenido,
                funciones o diseño personalizado.
              </p>
              <ul>
                <li>✓ Diseño personalizado</li>
                <li>✓ Secciones especiales</li>
                <li>✓ Integraciones</li>
                <li>✓ WhatsApp</li>
                <li>✓ Publicación online</li>
              </ul>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hola BSTIV, quiero cotizar una página web personalizada."
                  )
                }
              >
                Cotizar proyecto →
              </button>
            </article>
          </div>
        </section>

        <section className="section receive-section">
          <div className="section-heading">
            <span className="section-label">¿QUÉ RECIBES?</span>
            <h2>No solo entregamos una página.</h2>
            <p>
              Buscamos que tengas una herramienta que puedas utilizar
              realmente para tu negocio.
            </p>
          </div>

          <div className="receive-grid">
            <div className="receive-card">
              <span>01</span>
              <h3>Diseño adaptable</h3>
              <p>
                Tu proyecto podrá visualizarse correctamente desde
                computador, tablet y celular.
              </p>
            </div>
            <div className="receive-card">
              <span>02</span>
              <h3>Contacto por WhatsApp</h3>
              <p>
                Facilitamos que tus clientes puedan comunicarse contigo
                directamente.
              </p>
            </div>
            <div className="receive-card">
              <span>03</span>
              <h3>Publicación online</h3>
              <p>
                Te ayudamos a dejar tu proyecto disponible mediante
                un enlace para compartir.
              </p>
            </div>
            <div className="receive-card">
              <span>04</span>
              <h3>Atención personalizada</h3>
              <p>
                Hablamos contigo para entender lo que realmente necesita
                tu negocio.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="portafolio">
          <div className="section-heading">
            <span className="section-label">PORTAFOLIO</span>
            <h2>Proyectos que ya hemos construido.</h2>
            <p>
              Estos proyectos hacen parte de nuestro trabajo y sirven
              como demostración de lo que podemos desarrollar.
            </p>
          </div>

          <div className="portfolio-grid">
            <article className="portfolio-card">
              <div className="portfolio-preview lumiere-preview">
                <img
                  src={lumiereImage}
                  alt="Vista previa del proyecto LUMIÈRE"
                />
              </div>
              <div className="portfolio-info">
                <span>SITIO WEB</span>
                <h3>LUMIÈRE</h3>
                <p>
                  Demo de una tienda web de joyería con diseño elegante,
                  navegación por categorías y carrito.
                </p>
                <div className="portfolio-actions">
                  <a
                    href="https://lumiere-joyeria.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    VER PROYECTO →
                  </a>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        "Hola BSTIV, vi el proyecto LUMIÈRE y quiero algo similar para mi negocio."
                      )
                    }
                  >
                    Quiero algo así →
                  </button>
                </div>
              </div>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-preview tejidos-preview">
                <img
                  src={tejidosAnsadiImage}
                  alt="Vista previa del proyecto Tejidos Ansadi"
                />
              </div>
              <div className="portfolio-info">
                <span>SITIO WEB</span>
                <h3>Tejidos Ansadi</h3>
                <p>
                  Sitio empresarial para presentar productos, opciones
                  de personalización y solicitudes de cotización.
                </p>
                <div className="portfolio-actions">
                  <a
                    href="https://tejidos-ansadi.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    VER PROYECTO →
                  </a>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        "Hola BSTIV, vi el proyecto de Tejidos Ansadi y quiero algo similar para mi negocio."
                      )
                    }
                  >
                    Quiero algo así →
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section trust-section">
          <div className="trust-grid">
            <div className="trust-item">
              <strong>01</strong>
              <h3>Atención personalizada</h3>
              <p>
                Cada proyecto parte de las necesidades reales del negocio.
              </p>
            </div>
            <div className="trust-item">
              <strong>02</strong>
              <h3>Diseño adaptable</h3>
              <p>Pensamos en computador, tablet y celular.</p>
            </div>
            <div className="trust-item">
              <strong>03</strong>
              <h3>Comunicación directa</h3>
              <p>
                Puedes hablar directamente con nosotros durante el proyecto.
              </p>
            </div>
            <div className="trust-item">
              <strong>04</strong>
              <h3>Precios claros</h3>
              <p>
                Conocemos el alcance y el precio antes de comenzar.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="proceso">
          <div className="section-heading">
            <span className="section-label">PROCESO</span>
            <h2>Así trabajamos.</h2>
          </div>
          <div className="process-grid">
            <div className="process-step">
              <span>01</span>
              <h3>Hablamos</h3>
              <p>Nos cuentas qué hace tu negocio y qué necesitas.</p>
            </div>
            <div className="process-step">
              <span>02</span>
              <h3>Definimos</h3>
              <p>
                Organizamos el alcance, contenido y características
                del proyecto.
              </p>
            </div>
            <div className="process-step">
              <span>03</span>
              <h3>Desarrollamos</h3>
              <p>
                Construimos la solución y te mostramos los avances.
              </p>
            </div>
            <div className="process-step">
              <span>04</span>
              <h3>Entregamos</h3>
              <p>
                Dejamos tu proyecto listo para comenzar a utilizarlo.
              </p>
            </div>
          </div>
        </section>

        <section className="section before-section">
          <div className="before-card">
            <div>
              <span className="section-label">ANTES DE COMENZAR</span>
              <h2>Primero entendemos tu negocio.</h2>
              <p>
                No comenzamos a desarrollar sin saber qué necesitas.
                Primero hablamos contigo, definimos el proyecto y
                presentamos el alcance antes de iniciar.
              </p>
            </div>
            <div className="before-points">
              <div><span>✓</span> Definimos lo que necesitas</div>
              <div><span>✓</span> Revisamos el alcance</div>
              <div><span>✓</span> Presentamos la cotización</div>
              <div><span>✓</span> Acordamos el inicio</div>
            </div>
          </div>
        </section>

        <section className="section cta-section" id="contacto">
          <div className="cta-card">
            <span className="section-label">HABLEMOS</span>
            <h2>
              ¿Listo para darle presencia digital a tu negocio?
            </h2>
            <p>
              Cuéntanos qué necesitas y revisamos juntos qué solución
              puede adaptarse mejor a tu negocio.
            </p>
            <button
              className="primary-button"
              onClick={() =>
                openWhatsApp(
                  "Hola BSTIV, quiero hablar sobre una solución digital para mi negocio."
                )
              }
            >
              Hablar por WhatsApp →
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <div className="footer-brand">
            <img
              src="/bstiv-logo.svg"
              alt="BSTIV Tech"
              className="bstiv-footer-logo"
            />
            <div className="footer-logo">BSTIV TECH</div>
          </div>
          <p>Soluciones digitales para negocios.</p>
        </div>

        <p>© 2026 BSTIV. Todos los derechos reservados.</p>
      </footer>

      <button
        className="floating-whatsapp"
        onClick={() =>
          openWhatsApp(
            "Hola BSTIV, quiero información sobre sus servicios."
          )
        }
        aria-label="Contactar por WhatsApp"
      >
        <span>WA</span>
      </button>
    </div>
  );
}

export default App;