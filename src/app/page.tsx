export default function Home() {
  return (
    <>
      <a href="#inicio" className="skip-link">Saltar al contenido</a>

      {/* ===================== HEADER ===================== */}
      <header className="site-header">
        <div className="nav-inner">
          <a href="#inicio" className="brand">
            <span className="brand-name">CHARLEE</span>
            <span className="brand-tag">Mecánica · Refaccionaria</span>
          </a>

          <input type="checkbox" id="nav-toggle" />
          <label htmlFor="nav-toggle" className="menu-btn" aria-label="Abrir menú">
            <span></span><span></span><span></span>
          </label>

          <nav className="main-nav" id="site-nav">
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li className="has-sub" tabIndex={0}>
                <a href="#servicios">Servicios</a>
                <ul className="sub-nav">
                  <li><a href="#servicio-a">Servicio A · Mecánica general</a></li>
                  <li><a href="#servicio-b">Servicio B · Refaccionaria</a></li>
                </ul>
              </li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#casos">Casos de éxito</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contacto">Contacto</a></li>
              <li className="has-sub" tabIndex={0}>
                <a href="#legal">Legal</a>
                <ul className="sub-nav">
                  <li><a href="#aviso-privacidad">Aviso de privacidad</a></li>
                  <li><a href="#terminos">Términos y condiciones</a></li>
                  <li><a href="#cookies">Política de cookies</a></li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <div className="hazard" role="presentation"></div>

      {/* ===================== HERO / INICIO ===================== */}
      <section id="inicio" className="hero">
        <div className="wrap hero-inner">
          <span className="eyebrow">Taller automotriz · General Escobedo, N.L.</span>
          <h1>CHAR<span>LEE</span></h1>
          <p className="lead">Mecánica general y refacciones, sin rodeos. Diagnóstico honesto, la pieza correcta y tu auto listo cuando lo necesitas.</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="https://wa.me/528112345678?text=Hola%20Charlee%2C%20quiero%20agendar%20una%20revisi%C3%B3n%20para%20mi%20auto" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
            <a className="btn btn-secondary" href="#servicios">Ver servicios</a>
          </div>
          <span className="chip">Horario · Lun–Sáb 8:00–19:00</span>
        </div>
      </section>

      {/* ===================== SERVICIOS ===================== */}
      <section id="servicios" className="section-pad">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Órdenes de servicio</span>
            <h2>¿Qué hacemos por tu auto?</h2>
            <p>Dos áreas, un mismo taller: reparamos y también surtimos la pieza que necesitas, aunque no la traigas comprada con nosotros.</p>
          </div>

          <div className="tags-board">
            <article className="ticket-tag" id="servicio-a">
              <span className="ticket-num">N.° 01 — SERVICIO A</span>
              <h3>Mecánica general y diagnóstico</h3>
              <ul className="ticket-list">
                <li>Diagnóstico computarizado antes de cotizar</li>
                <li>Frenos, suspensión y dirección</li>
                <li>Afinación mayor y menor</li>
                <li>Sistema eléctrico y batería</li>
                <li>Cambio de aceite y filtros</li>
              </ul>
              <a className="mini-link" href="https://wa.me/528112345678?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20mec%C3%A1nica%20general%20(Servicio%20A)" target="_blank" rel="noopener noreferrer">Preguntar por este servicio →</a>
            </article>

            <article className="ticket-tag" id="servicio-b">
              <span className="ticket-num">N.° 02 — SERVICIO B</span>
              <h3>Refaccionaria</h3>
              <ul className="ticket-list">
                <li>Piezas originales y genéricas</li>
                <li>Búsqueda de refacciones difíciles de encontrar</li>
                <li>Entrega el mismo día en piezas con stock</li>
                <li>Asesoría para elegir la pieza correcta</li>
                <li>Precios especiales para talleres</li>
              </ul>
              <a className="mini-link" href="https://wa.me/528112345678?text=Hola%2C%20busco%20una%20refacci%C3%B3n%20(Servicio%20B)" target="_blank" rel="noopener noreferrer">Preguntar por una pieza →</a>
            </article>
          </div>
        </div>
      </section>

      {/* ===================== NOSOTROS ===================== */}
      <section id="nosotros" className="section-pad" style={{ background: 'var(--asphalt-2)' }}>
        <div className="wrap nosotros-grid">
          <div>
            <span className="eyebrow">Quiénes somos</span>
            <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', margin: '10px 0 18px' }}>Un taller de barrio que cuida cada detalle</h2>
            <p>Charlee nació como un taller familiar en General Escobedo y sigue funcionando con la misma idea: explicarte qué tiene tu auto antes de tocarlo, y cobrarte por lo que en verdad necesita.</p>
            <p>No vendemos reparaciones de más. Si una pieza aguanta, te lo decimos. Si hay una opción más económica que funciona igual, también te la decimos.</p>
            <div className="stat-mini-row">
              <div className="stat-mini"><b>+15</b><span>Años en el oficio</span></div>
              <div className="stat-mini"><b>100%</b><span>Piezas garantizadas</span></div>
              <div className="stat-mini"><b>0</b><span>Cobros sorpresa</span></div>
            </div>
          </div>

          <div className="illustration-frame">
            <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <g>
                <circle cx="110" cy="110" r="62" fill="var(--rust)"></circle>
                <circle cx="110" cy="110" r="34" fill="var(--asphalt-2)"></circle>
                <circle cx="110" cy="110" r="12" fill="var(--paper)"></circle>
                <g fill="var(--rust)">
                  <rect x="102" y="16" width="16" height="30" rx="3"></rect>
                  <rect x="102" y="174" width="16" height="30" rx="3"></rect>
                  <rect x="16" y="102" width="30" height="16" rx="3"></rect>
                  <rect x="174" y="102" width="30" height="16" rx="3"></rect>
                  <rect x="102" y="16" width="16" height="30" rx="3" transform="rotate(45 110 110)"></rect>
                  <rect x="102" y="174" width="16" height="30" rx="3" transform="rotate(45 110 110)"></rect>
                  <rect x="16" y="102" width="30" height="16" rx="3" transform="rotate(45 110 110)"></rect>
                  <rect x="174" y="102" width="30" height="16" rx="3" transform="rotate(45 110 110)"></rect>
                </g>
                <g transform="rotate(-35 110 110)">
                  <rect x="40" y="100" width="140" height="20" rx="4" fill="var(--yellow)"></rect>
                  <circle cx="40" cy="110" r="20" fill="none" stroke="var(--yellow)" strokeWidth="10"></circle>
                  <rect x="170" y="98" width="22" height="24" rx="3" fill="var(--yellow)"></rect>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ===================== CASOS DE ÉXITO ===================== */}
      <section id="casos" className="section-pad">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Bitácora de resultados</span>
            <h2>Resultados que hablan</h2>
            <p>Números que llevamos como se lleva el kilometraje: con cuidado y sin inflar nada.</p>
          </div>

          <div className="stat-row">
            <div className="stat-card">
              <div className="odometer"><span>1</span><span>2</span><span>0</span><span>0</span><span>+</span></div>
              <label>Autos atendidos</label>
            </div>
            <div className="stat-card">
              <div className="odometer"><span>4</span><span>.</span><span>9</span></div>
              <label>Calificación promedio</label>
            </div>
            <div className="stat-card">
              <div className="odometer"><span>9</span><span>2</span><span>%</span></div>
              <label>Clientes que regresan</label>
            </div>
            <div className="stat-card">
              <div className="odometer"><span>2</span><span>4</span><span>h</span></div>
              <label>Respuesta promedio</label>
            </div>
          </div>

          <div className="testimonial-row">
            <div className="testimonial">
              <p>Me explicaron exactamente qué tenía mi carro y cuánto iba a costar antes de tocarlo. Eso ya no se ve.</p>
              <cite>— Sergio R., cliente desde 2021</cite>
            </div>
            <div className="testimonial">
              <p>Encontraron una refacción que en otros tres lugares me dijeron que ya no se conseguía.</p>
              <cite>— Lupita M., cliente</cite>
            </div>
            <div className="testimonial">
              <p>Rápidos, honestos y el precio fue justo. Volví dos veces más y siempre igual.</p>
              <cite>— Don Beto, cliente</cite>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BLOG ===================== */}
      <section id="blog" className="section-pad" style={{ background: 'var(--asphalt-2)' }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Tips del taller</span>
            <h2>Blog</h2>
            <p>Notas cortas para que entiendas tu auto, no para que memorices términos.</p>
          </div>

          <div className="blog-grid">
            <article className="blog-card">
              <span className="blog-date">12 jun 2026</span>
              <h3>¿Cuándo cambiar las pastillas de freno?</h3>
              <p>Tres señales que no debes ignorar y una que sí puede esperar al siguiente servicio.</p>
              <a href="#blog">Leer más <span>→</span></a>
            </article>
            <article className="blog-card">
              <span className="blog-date">02 jun 2026</span>
              <h3>Refacción original vs. genérica: qué elegir</h3>
              <p>No siempre la original es la mejor opción ni la genérica la más barata a largo plazo.</p>
              <a href="#blog">Leer más <span>→</span></a>
            </article>
            <article className="blog-card">
              <span className="blog-date">20 may 2026</span>
              <h3>Checklist antes de un viaje largo</h3>
              <p>Diez minutos de revisión que evitan quedarte varado en carretera.</p>
              <a href="#blog">Leer más <span>→</span></a>
            </article>
          </div>
        </div>
      </section>

      {/* ===================== CONTACTO ===================== */}
      <section id="contacto" className="section-pad">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Contacto</span>
            <h2>Ven o escríbenos</h2>
            <p>Estamos en General Escobedo. Si prefieres, manda WhatsApp y te decimos al toque si tenemos la pieza o el espacio en taller.</p>
          </div>

          <div className="contacto-grid">
            <div className="contact-card">
              <h3>Charlee · Taller y refaccionaria</h3>

              <div className="contact-row">
                <div>
                  <b>Dirección</b>
                  Av. Benito Juárez 482, Col. Centro<br />General Escobedo, N.L., C.P. 66050
                </div>
              </div>

              <div className="contact-row">
                <div>
                  <b>Teléfono</b>
                  <a href="tel:+528112345678">81 1234 5678</a>
                </div>
              </div>

              <div className="contact-row">
                <div>
                  <b>WhatsApp</b>
                  <a href="https://wa.me/528112345678" target="_blank" rel="noopener noreferrer">Escribir directo →</a>
                </div>
              </div>

              <div className="contact-row">
                <div>
                  <b>Correo</b>
                  <a href="mailto:contacto@tallercharlee.mx">contacto@tallercharlee.mx</a>
                </div>
              </div>

              <table className="hours">
                <tbody>
                  <tr><td>Lunes a viernes</td><td>8:00–19:00</td></tr>
                  <tr><td>Sábado</td><td>8:00–15:00</td></tr>
                  <tr><td>Domingo</td><td>Cerrado</td></tr>
                </tbody>
              </table>

              <div className="contact-row">
                <div style={{ width: '100%' }}>
                  <b>Síguenos</b>
                  <div className="social-row">
                    <a className="social-icon" href="https://facebook.com/tallercharlee" target="_blank" rel="noopener noreferrer" aria-label="Charlee en Facebook">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 8.5h-2c-.8 0-1.5.7-1.5 1.5v2h3.3l-.5 3h-2.8v7h-3v-7H8v-3h2v-2.3C10 7.9 11.7 6 14.2 6H16v2.5z" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"></path>
                      </svg>
                    </a>
                    <a className="social-icon" href="https://instagram.com/tallercharlee" target="_blank" rel="noopener noreferrer" aria-label="Charlee en Instagram">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="4" y="4" width="16" height="16" rx="4.5" strokeWidth="1.5"></rect>
                        <circle cx="12" cy="12" r="3.8" strokeWidth="1.5"></circle>
                        <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" stroke="none"></circle>
                      </svg>
                    </a>
                    <a className="social-icon" href="https://www.tiktok.com/@tallercharlee" target="_blank" rel="noopener noreferrer" aria-label="Charlee en TikTok">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 4v9.6a3.1 3.1 0 1 1-2.4-3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M14 4c.3 2.1 1.9 3.7 4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-frame">
              <iframe
                src="https://www.google.com/maps?q=Av.+Benito+Ju%C3%A1rez,+General+Escobedo,+Nuevo+Le%C3%B3n&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Charlee en Google Maps">
              </iframe>
            </div>
          </div>
        </div>
      </section>

      <div className="hazard" role="presentation"></div>

      {/* ===================== FOOTER / LEGAL ===================== */}
      <footer id="legal">
        <div className="wrap footer-top">
          <div>
            <h4>Charlee</h4>
            <p>Taller mecánico y refaccionaria en General Escobedo, Nuevo León. Diagnóstico honesto y refacciones correctas, todos los días del taller.</p>
            <div className="social-row" style={{ marginTop: '18px' }}>
              <a className="social-icon" href="https://facebook.com/tallercharlee" target="_blank" rel="noopener noreferrer" aria-label="Charlee en Facebook">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 8.5h-2c-.8 0-1.5.7-1.5 1.5v2h3.3l-.5 3h-2.8v7h-3v-7H8v-3h2v-2.3C10 7.9 11.7 6 14.2 6H16v2.5z" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"></path>
                </svg>
              </a>
              <a className="social-icon" href="https://instagram.com/tallercharlee" target="_blank" rel="noopener noreferrer" aria-label="Charlee en Instagram">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="16" height="16" rx="4.5" strokeWidth="1.5"></rect>
                  <circle cx="12" cy="12" r="3.8" strokeWidth="1.5"></circle>
                  <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" stroke="none"></circle>
                </svg>
              </a>
              <a className="social-icon" href="https://www.tiktok.com/@tallercharlee" target="_blank" rel="noopener noreferrer" aria-label="Charlee en TikTok">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 4v9.6a3.1 3.1 0 1 1-2.4-3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M14 4c.3 2.1 1.9 3.7 4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4>Navegación</h4>
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#casos">Casos de éxito</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto rápido</h4>
            <ul>
              <li><a href="https://wa.me/528112345678" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href="tel:+528112345678">81 1234 5678</a></li>
              <li><a href="mailto:contacto@tallercharlee.mx">contacto@tallercharlee.mx</a></li>
            </ul>
          </div>
        </div>

        <div className="wrap legal-block">
          <span className="eyebrow">Legal</span>
          <p className="note">Textos de ejemplo para esta página de demostración. Antes de publicarlos, te recomendamos que un abogado los revise y adapte a tu operación real.</p>

          <details id="aviso-privacidad">
            <summary>Aviso de privacidad</summary>
            <p>Charlee recaba datos de contacto (nombre, teléfono y correo) únicamente para dar seguimiento a cotizaciones, citas y servicios solicitados. No compartimos tu información con terceros para fines distintos a la operación del taller. Puedes solicitar la actualización o eliminación de tus datos escribiendo a contacto@tallercharlee.mx.</p>
          </details>

          <details id="terminos">
            <summary>Términos y condiciones</summary>
            <p>Las cotizaciones de mano de obra y refacciones tienen una vigencia de 15 días naturales. Las piezas instaladas por Charlee cuentan con garantía según el fabricante; la mano de obra cuenta con garantía por escrito que se entrega al recoger el vehículo. El cliente autoriza el diagnóstico y cualquier reparación adicional antes de que esta se realice.</p>
          </details>

          <details id="cookies">
            <summary>Política de cookies</summary>
            <p>Este sitio de demostración no instala cookies de rastreo ni de publicidad. Si en el futuro se integran herramientas de analítica o de mapas que requieran cookies, se actualizará este aviso e informaremos al visitante antes de su uso.</p>
          </details>
        </div>

        <div className="wrap copyright">
          <span>© 2026 Charlee · Mecánica y Refaccionaria</span>
          <span>Hecho en General Escobedo, N.L.</span>
        </div>
      </footer>

      {/* ===================== WHATSAPP FLOTANTE ===================== */}
      <a className="wa-float" href="https://wa.me/528112345678?text=Hola%20Charlee%2C%20tengo%20una%20pregunta" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 9c0-1.1.9-2 2-2h1.3c.5 0 .9.3 1 .8l1 3.3c.1.4 0 .8-.3 1.1l-1.4 1.4c.9 2 2.5 3.6 4.5 4.5l1.4-1.4c.3-.3.7-.4 1.1-.3l3.3 1c.5.1.8.5.8 1V21c0 1.1-.9 2-2 2h-1C13.9 23 9 18.1 9 12v-3z" fill="#1B1A18" />
        </svg>
      </a>
    </>
  );
}
