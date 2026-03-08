<script setup>
</script>

<template>
  <!-- CAPA 2: Footer Body -->
  <footer class="footer-body">
    <div class="footer-inner">
      <!-- Columna 1: Brand -->
      <div class="footer-brand">
        <div class="footer-logo">Pastorea</div>
        <p class="footer-tagline">
          Administración ministerial inteligente
          para iglesias en Guatemala y Centroamérica.
          Orden en la Casa de Dios, digitalmente.
        </p>

        <!-- Redes sociales -->
        <div class="footer-social">
          <a href="#" class="social-link social-link--fb" aria-label="Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="#" class="social-link social-link--ig" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="https://wa.me/50200000000" class="social-link social-link--wa" aria-label="WhatsApp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </a>
        </div>

        <!-- Mini trust badge -->
        <div class="footer-trust-badge">
          <span class="ftb-icon">🔒</span>
          <span class="ftb-text">
            Datos encriptados · Servidores seguros
          </span>
        </div>

        <!-- Frase bíblica -->
        <div class="footer-verse">
          <div class="fv-bar"></div>
          <blockquote class="fv-text">
            "Todo se haga decentemente y con orden."
          </blockquote>
          <cite class="fv-ref">— 1 Corintios 14:40</cite>
        </div>
      </div>

      <!-- Columna 2: Producto -->
      <div class="footer-col">
        <h4 class="footer-col-title">Producto</h4>
        <ul class="footer-links">
          <li><a href="#modules">Funcionalidades</a></li>
          <li><a href="#pricing">Planes y precios</a></li>
          <li><a href="#demo">Demo gratuito</a></li>
          <li>
            <a href="#">
              Novedades
              <span class="link-badge">Nuevo</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Columna 3: Recursos -->
      <div class="footer-col">
        <h4 class="footer-col-title">Recursos</h4>
        <ul class="footer-links">
          <li><a href="#">Centro de ayuda</a></li>
          <li><a href="#">Blog ministerial</a></li>
          <li><a href="#">Casos de éxito</a></li>
          <li><a href="#">Capacitaciones</a></li>
        </ul>
      </div>

      <!-- Columna 4: Contacto directo -->
      <div class="footer-col">
        <h4 class="footer-col-title">Contacto</h4>

        <div class="footer-contact-items">
          <a href="https://wa.me/50233124102" class="footer-contact-item">
            <div class="fci-icon" style="background:rgba(16,185,129,0.1); border-color:rgba(16,185,129,0.2)">
              📲
            </div>
            <div class="fci-content">
              <span class="fci-label">WhatsApp</span>
              <span class="fci-value">+502 0000-0000</span>
            </div>
          </a>

          <a href="mailto:hola@pastorea.app" class="footer-contact-item">
            <div class="fci-icon" style="background:rgba(201,147,58,0.1); border-color:rgba(201,147,58,0.2)">
              ✉️
            </div>
            <div class="fci-content">
              <span class="fci-label">Email</span>
              <span class="fci-value">hola@pastorea.app</span>
            </div>
          </a>

          <div class="footer-contact-item no-link">
            <div class="fci-icon" style="background:rgba(59,130,246,0.1); border-color:rgba(59,130,246,0.2)">
              🇬🇹
            </div>
            <div class="fci-content">
              <span class="fci-label">Basados en</span>
              <span class="fci-value">Guatemala, Centroamérica</span>
            </div>
          </div>

          <div class="footer-payments" title="Pagos procesados con encriptación SSL">
            <div class="fp-header">
              <span class="fp-lock">🔒</span>
              <span class="fp-label">Pagos seguros</span>
            </div>
            <div class="fp-banks">
              <span class="fp-bank">Banrural</span>
              <span class="fp-bank">BI</span>
              <span class="fp-bank">G&T</span>
              <span class="fp-bank">Visa</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CAPA 3: Footer Bottom Bar -->
    <div class="footer-bottom-bar">
      <div class="fbb-inner">
        <p class="fbb-copy">
          © 2025 Pastorea. Todos los derechos reservados.
          Hecho con ❤️ en Guatemala.
        </p>

        <div class="fbb-legal">
          <a href="#">Términos de uso</a>
          <span class="fbb-sep">·</span>
          <a href="#">Privacidad</a>
          <span class="fbb-sep">·</span>
          <a href="#">Cookies</a>
        </div>

        <p class="fbb-soli">
          <em>Soli Deo Gloria</em>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* CTA Strip - AJUSTE 1: Más respiración */
.footer-cta-strip {
  background: rgba(10, 15, 30, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid rgba(201, 147, 58, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding: 72px 64px;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.footer-cta-strip::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 1px;
  background: linear-gradient(90deg,
      transparent,
      var(--gold),
      transparent);
}

.fcs-inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 48px;
  flex-wrap: wrap;
}

.fcs-left {
  flex: 1;
  min-width: 280px;
}

.fcs-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--emerald);
  margin-bottom: 16px;
}

.fcs-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--emerald);
  animation: blink 2s infinite;
}

@keyframes blink {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }
}

.fcs-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 3.5vw, 42px);
  font-weight: 700;
  color: var(--text-white);
  line-height: 1.15;
  margin: 0;
}

.fcs-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
}

.fcs-btn-primary {
  background: linear-gradient(135deg, var(--emerald), #34d399);
  color: #0a0f1e;
  font-weight: 700;
  font-size: 16px;
  padding: 16px 32px;
  border-radius: 12px;
  text-decoration: none;
  box-shadow: 0 6px 24px rgba(16, 185, 129, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.fcs-btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
}

.fcs-fine {
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 10px;
  text-align: right;
}

/* Footer Body */
.footer-body {
  background: linear-gradient(180deg, rgba(10, 15, 30, 0.95), rgba(5, 8, 13, 0.9));
  padding: 64px 48px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 4px 12px rgba(0, 0, 0, 0.15);
}

.footer-body::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 70% 50% at 30% 90%, rgba(201, 147, 58, 0.06), transparent);
  pointer-events: none;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 48px;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .footer-inner {
    grid-template-columns: repeat(2, 1fr);
    gap: 36px;
  }
}

@media (max-width: 480px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: 24px;
    text-align: center;
  }

  .footer-brand,
  .footer-col {
    justify-self: center;
  }
}

.footer-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--gold-light);
  margin-bottom: 14px;
}

.footer-tagline {
  font-size: 13px;
  color: var(--text-dim);
  line-height: 1.7;
  margin-bottom: 20px;
  max-width: 260px;
}

.footer-social {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.social-link {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  text-decoration: none;
  transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
}

.social-link:hover {
  transform: translateY(-3px);
}

.social-link--fb:hover {
  background: rgba(24, 119, 242, 0.15);
  border-color: rgba(24, 119, 242, 0.3);
  color: #1877F2;
}

.social-link--ig:hover {
  background: rgba(225, 48, 108, 0.12);
  border-color: rgba(225, 48, 108, 0.25);
  color: #E1306C;
}

.social-link--wa:hover {
  background: rgba(37, 211, 102, 0.12);
  border-color: rgba(37, 211, 102, 0.25);
  color: #25D366;
}

.footer-trust-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 11px;
  color: var(--text-dim);
}

.ftb-icon {
  font-size: 12px;
}

/* AJUSTE 4: Frase bíblica */
.footer-verse {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.fv-bar {
  width: 32px;
  height: 2px;
  background: linear-gradient(90deg, var(--gold), var(--emerald));
  border-radius: 1px;
  margin-bottom: 12px;
}

.fv-text {
  font-family: 'Cormorant Garamond', serif;
  font-size: 14px;
  font-style: italic;
  color: rgba(201, 147, 58, 0.45);
  line-height: 1.5;
  margin: 0 0 4px 0;
  border: none;
  padding: 0;
}

.fv-ref {
  font-size: 10px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.2);
  display: block;
}

.footer-col-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.35);
  margin-bottom: 20px;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a {
  font-size: 13px;
  color: var(--text-dim);
  text-decoration: none;
  transition: color 0.2s, text-decoration 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.footer-links a:hover {
  color: var(--gold-light);
  text-decoration: underline;
}

.link-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(16, 185, 129, 0.15);
  color: var(--emerald);
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.footer-contact-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid transparent;
  transition: all 0.2s;
}

.footer-contact-item:not(.no-link):hover {
  background: rgba(255, 255, 255, 0.02);
  border-color: rgba(201, 147, 58, 0.1);
}

.fci-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 9px;
  border: 1px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.fci-label {
  display: block;
  font-size: 10px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 2px;
}

.fci-value {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-white);
}

/* AJUSTE 5: Label de pagos con candado */
.footer-payments {
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.fp-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.fp-lock {
  font-size: 11px;
}

.fp-label {
  font-size: 10px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 700;
}

.fp-banks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.fp-bank {
  font-size: 10px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.2s;
  cursor: default;
}

.fp-bank:hover {
  background: rgba(201, 147, 58, 0.08);
  border-color: rgba(201, 147, 58, 0.2);
  color: var(--gold-light);
}

/* Footer Bottom Bar - AJUSTE 3 y BONUS */
.footer-bottom-bar {
  background: #03070f;
  border-top: 1px solid transparent;
  background-clip: padding-box;
  padding: 20px 48px;
  margin-top: 48px;
  position: relative;
}

.footer-bottom-bar::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg,
      transparent 0%,
      rgba(201, 147, 58, 0.15) 20%,
      rgba(16, 185, 129, 0.1) 50%,
      rgba(201, 147, 58, 0.15) 80%,
      transparent 100%);
}

.fbb-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.fbb-copy {
  font-size: 12px;
  color: var(--text-dim);
  margin: 0;
}

.fbb-legal {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fbb-legal a {
  font-size: 12px;
  color: var(--text-dim);
  text-decoration: none;
  transition: color 0.2s;
}

.fbb-legal a:hover {
  color: var(--gold-light);
}

.fbb-sep {
  color: rgba(255, 255, 255, 0.15);
}

/* AJUSTE 3: Soli Deo Gloria más prominente */
.fbb-soli {
  font-family: 'Cormorant Garamond', serif;
  font-size: 14px;
  font-style: italic;
  color: rgba(201, 147, 58, 0.55);
  letter-spacing: 1.5px;
  margin: 0;
  transition: color 0.3s;
}

.fbb-soli:hover {
  color: rgba(201, 147, 58, 0.8);
}

.fbb-soli::before {
  content: '✦';
  margin-right: 8px;
  font-style: normal;
  font-size: 10px;
  opacity: 0.5;
}

/* Responsive */
@media (max-width: 768px) {
  .footer-cta-strip {
    padding: 40px 24px;
  }

  .fcs-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .fcs-right {
    align-items: flex-start;
    width: 100%;
  }

  .fcs-btn-primary {
    width: 100%;
    justify-content: center;
  }

  .fcs-fine {
    text-align: left;
  }

  .footer-body {
    padding: 48px 24px 0;
  }

  .footer-inner {
    grid-template-columns: 1fr 1fr;
    gap: 36px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  /* Ocultar frase bíblica en mobile */
  .footer-verse {
    display: none;
  }

  .footer-bottom-bar {
    padding: 16px 24px;
  }

  .fbb-inner {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .footer-inner {
    grid-template-columns: 1fr;
  }
}
</style>
