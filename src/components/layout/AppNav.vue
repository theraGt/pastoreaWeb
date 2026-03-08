<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const isNavVisible = ref(true)
let lastScrollY = 0

// ---- DATOS DE NAVEGACIÓN — refactorizar como array ----
const navLinks = [
  {
    href: '#problem',
    sectionId: 'problem',
    title: 'Soluciones',
    desc: 'El problema que resolvemos',
    icon: '💡'
  },
  {
    href: '#modules',
    sectionId: 'modules',
    title: 'Módulos',
    desc: 'Todas las funcionalidades',
    icon: '🧩'
  },
  {
    href: '#dashboard',
    sectionId: 'dashboard',
    title: 'Dashboard',
    desc: 'Tu congregación en números',
    icon: '📊'
  },
  {
    href: '#implementacion',
    sectionId: 'impl',
    title: 'Implementación',
    desc: 'Plan de 4 semanas',
    icon: '🚀'
  },
  {
    href: '#pricing',
    sectionId: 'pricing',
    title: 'Planes',
    desc: 'Desde Q0 · Gratis para empezar',
    icon: '💰'
  },
]

// ---- Bug 3 — Estado activo dinámico basado en scroll ----
const activeSection = ref('')

const updateActiveSection = () => {
  const sections = navLinks.map(l => l.sectionId)
  const scrollY = window.scrollY + 120 // Un poco más de margen para mejor activación

  for (const id of sections) {
    const el = document.getElementById(id)
    if (el) {
      const top = el.offsetTop
      const bottom = top + el.offsetHeight
      if (scrollY >= top && scrollY < bottom) {
        activeSection.value = id
        break
      }
    }
  }
}

const currentSectionName = computed(() => {
  const link = navLinks.find(l => l.sectionId === activeSection.value)
  return link?.title || ''
})

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

const closeMenu = () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
}

const handleNavScroll = () => {
  const currentScrollY = window.scrollY
  isScrolled.value = currentScrollY > 40

  // Ocultar al bajar, mostrar al subir (solo en desktop para no molestar en móvil)
  if (currentScrollY > 500) {
    isNavVisible.value = currentScrollY < lastScrollY
  } else {
    isNavVisible.value = true
  }

  if (currentScrollY > 10 && isMenuOpen.value) {
    closeMenu()
  }
  lastScrollY = currentScrollY
}

const handleKeydown = (e) => {
  if (e.key === 'Escape') closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', handleNavScroll, { passive: true })
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  updateActiveSection() // Check inicial
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleNavScroll)
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <nav id="main-nav" :class="{ 'nav-scrolled': isScrolled, 'nav-hidden': !isNavVisible && !isMenuOpen }">
    <div class="nav-container">
      <a href="#" class="nav-logo" @click="closeMenu">Pastorea</a>

      <!-- Desktop Navigation links refactorizadas con v-for -->
      <div class="nav-links desktop-only">
        <a v-for="link in navLinks" :key="link.sectionId" :href="link.href"
          :class="{ 'active-link': activeSection === link.sectionId }">
          {{ link.title }}
        </a>
      </div>

      <div class="nav-actions desktop-only">
        <a href="https://wa.me/50233124102" class="nav-action-link" title="Escríbenos por WhatsApp">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </a>
        <a href="mailto:theraguate@gmail.com" class="nav-action-link" title="Escríbenos por email">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 6l-10 7L2 6" />
          </svg>
        </a>
        <a href="#demo" class="nav-cta">Agenda Demo →</a>
      </div>

      <button class="hamburger mobile-only" @click="toggleMenu" :class="{ 'is-open': isMenuOpen }"
        :aria-label="isMenuOpen ? 'Cerrar menú' : 'Abrir menú'" aria-expanded="isMenuOpen">
        <span class="ham-line ham-line--top"></span>
        <span class="ham-line ham-line--mid"></span>
        <span class="ham-line ham-line--bot"></span>
      </button>
    </div>
  </nav>

  <Transition name="fade-overlay">
    <div v-if="isMenuOpen" class="menu-overlay" @click="closeMenu"></div>
  </Transition>

  <Transition name="slide-panel">
    <div v-if="isMenuOpen" class="mobile-menu-panel">

      <!-- MEJORA 1 — Header del panel más compacto y refinado -->
      <div class="panel-header">
        <div class="panel-header-brand">
          <div class="panel-logo">Pastorea</div>
          <br>
          <div class="panel-logo-sub">Gestión ministerial</div>
        </div>
        <button class="panel-close" @click="closeMenu">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round">
            <line x1="1" y1="1" x2="13" y2="13" />
            <line x1="13" y1="1" x2="1" y2="13" />
          </svg>
        </button>
      </div>

      <!-- MEJORA 6 — Indicador de sección actual -->
      <div class="panel-current-section" v-if="activeSection">
        <span class="pcs-label">Estás en:</span>
        <span class="pcs-value">{{ currentSectionName }}</span>
      </div>

      <!-- MEJORA 2 — Badge con animación de pulso mejorada -->
      <div class="panel-status-row">
        <div class="panel-badge">
          <span class="badge-dot"></span>
          50+ iglesias activas
        </div>
        <div class="panel-status-time">
          Soporte disponible ahora
        </div>
      </div>

      <!-- Links del panel refactorizados con v-for y estado activo (Bug 3) -->
      <nav class="panel-nav">
        <a v-for="link in navLinks" :key="link.sectionId" :href="link.href" class="panel-link"
          :class="{ 'panel-link--active': activeSection === link.sectionId }" @click="closeMenu">
          <span class="panel-link-icon">{{ link.icon }}</span>
          <span class="panel-link-content">
            <span class="panel-link-title">{{ link.title }}</span>
            <span class="panel-link-desc">{{ link.desc }}</span>
          </span>
          <span class="panel-link-arrow">→</span>
        </a>
      </nav>

      <!-- MEJORA 3 — Separador visual más elaborado -->
      <div class="panel-divider">
        <div class="pd-line"></div>
        <span class="pd-label">Contáctanos</span>
        <div class="pd-line"></div>
      </div>

      <div class="panel-ctas">
        <!-- MEJORA 4 — Botón WhatsApp con micro-animación shimmer/pulso -->
        <a href="https://wa.me/50233124102" class="panel-cta-primary" @click="closeMenu">
          📲 Agenda por WhatsApp
        </a>
        <a href="mailto:theraguate@gmail.com" class="panel-cta-secondary" @click="closeMenu">
          ✉ Escríbenos por email
        </a>
      </div>

      <!-- MEJORA 5 — Footer del panel más rico -->
      <div class="panel-footer">
        <div class="panel-verse">
          <span class="pv-quote">"</span>
          Todo se haga decentemente y con orden.
          <span class="pv-ref">— 1 Cor. 14:40</span>
        </div>

        <p class="panel-footer-text">
          Sin compromisos · Demo gratuito · Respuesta en 2h
        </p>

        <div class="panel-stats">
          <div class="ps-item">
            <span class="ps-num">50+</span>
            <span class="ps-label">Iglesias</span>
          </div>
          <div class="ps-sep"></div> <!-- ← falta -->
          <div class="ps-item">
            <span class="ps-num">Q0</span>
            <span class="ps-label">Empieza</span>
          </div>
          <div class="ps-sep"></div> <!-- ← falta -->
          <div class="ps-item">
            <span class="ps-num">30d</span>
            <span class="ps-label">Resultados</span>
          </div>
        </div>
      </div>

    </div>
  </Transition>
</template>

<style scoped>
/* ── Nav base styles ── */
nav {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  padding: 24px 0;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
}

nav.nav-scrolled {
  padding: 12px 0;
  background: rgba(10, 15, 30, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
}

nav.nav-hidden {
  transform: translateY(-100%);
}

.nav-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--gold-light);
  text-decoration: none;
  transition: opacity 0.3s;
}

.nav-logo:hover {
  opacity: 0.8;
}

.nav-links {
  display: flex;
  gap: 28px;
  align-items: center;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.nav-links a.active-link {
  color: var(--gold-light);
  position: relative;
}

.nav-links a.active-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--gold), var(--emerald));
  border-radius: 1px;
}

.nav-actions {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-left: auto;
}

.nav-action-link {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-mid);
  text-decoration: none;
  transition: all 0.2s;
}

.nav-action-link:hover {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.25);
  color: var(--emerald);
  transform: translateY(-2px);
}

.nav-links a {
  color: var(--text-mid);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  will-change: transform, color;
}

.nav-links a:hover {
  color: var(--gold-light);
  text-decoration: underline;
  transform: scale(1.02);
}

.nav-cta {
  background: var(--emerald) !important;
  color: #0a0f1e !important;
  font-weight: 700 !important;
  padding: 10px 24px !important;
  border-radius: 50px !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.2);
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
}

.nav-cta:hover {
  transform: translateY(-2px) scale(1.02) !important;
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3) !important;
}

@media(max-width:900px) {
  nav {
    padding: 16px 0;
  }

  .nav-container {
    padding: 0 24px;
  }

  nav.nav-scrolled {
    padding: 12px 0;
  }
}


/* ── Botón hamburguesa ── */
.hamburger {
  display: none;
  /* Default hidden, shown in media query */
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.2s;
  position: relative;
  z-index: 200;
}

.hamburger:hover {
  background: rgba(201, 147, 58, 0.1);
}

.ham-line {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--gold-light);
  border-radius: 2px;
  transform-origin: center;
  transition:
    transform 0.35s cubic-bezier(0.23, 1, 0.32, 1),
    opacity 0.25s ease,
    width 0.25s ease;
}

.hamburger.is-open .ham-line--top {
  transform: translateY(7px) rotate(45deg);
}

.hamburger.is-open .ham-line--mid {
  opacity: 0;
  transform: scaleX(0);
}

.hamburger.is-open .ham-line--bot {
  transform: translateY(-7px) rotate(-45deg);
}


/* ── Overlay backdrop ── */
.menu-overlay {
  position: fixed;
  inset: 0;
  background: rgba(5, 8, 18, 0.7);
  backdrop-filter: blur(4px);
  z-index: 150;
}

/* ✅ REEMPLAZAR el .mobile-menu-panel base con este: */
.mobile-menu-panel {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(340px, 85vw);
  z-index: 160;

  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;

  padding: 24px;
  gap: 0;

  background: linear-gradient(160deg, #0f1728 0%, #0a0f1e 100%);
  border-left: 1px solid rgba(201, 147, 58, 0.15);
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.5);

  /* sin backdrop-filter — causa conflictos en Android */
}

/* MEJORA 1 — Header del panel más compacto y refinado */
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  flex-shrink: 0;
}

.panel-header-brand {
  display: flex;
  flex-direction: column;
}

.panel-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--gold-light);
  line-height: 1.1;
}

.panel-logo-sub {
  font-size: 10px;
  color: var(--text-dim);
  letter-spacing: 0.5px;
  margin-top: 1px;
}

.panel-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--text-mid);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.panel-close:hover {
  background: rgba(224, 92, 92, 0.1);
  border-color: rgba(224, 92, 92, 0.2);
  color: #E05C5C;
}

/* MEJORA 6 — Indicador de sección actual */
.panel-current-section {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 8px;
  flex-shrink: 0;
}

.pcs-value {
  color: var(--emerald);
  font-weight: 600;
}

/* MEJORA 2 — Badge con animación de pulso mejorada */
.panel-status-row {
  display: absolute;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 8px;
  flex-shrink: 0;
}

.panel-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 500;
  color: var(--emerald);
}

.badge-dot {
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
    opacity: 0.3;
  }
}

.panel-status-time {
  font-size: 10px;
  color: var(--emerald);
  display: flex;
  align-items: center;
  gap: 5px;
}

.panel-status-time::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--emerald);
  display: inline-block;
}

/* Links del panel (Bug 2 & 3 Fixes) */
.panel-nav {
  display: block;
  flex-direction: column;
  gap: 0;
  margin-bottom: 0;
  top: 250px;
  flex-shrink: 0;
}

.panel-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 12px;
  border-radius: 12px;
  text-decoration: none;
  border: 1px solid transparent;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
}

.panel-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg,
      rgba(201, 147, 58, 0.06),
      transparent);
  opacity: 0;
  transition: opacity 0.2s;
}

.panel-link:hover {
  background: rgba(201, 147, 58, 0.06);
  border-color: rgba(201, 147, 58, 0.15);
}

.panel-link:hover::before {
  opacity: 1;
}

.panel-link:hover .panel-link-arrow {
  transform: translateX(4px);
  color: var(--gold-light);
}

.panel-link:hover .panel-link-title {
  color: var(--gold-light);
}

/* Active state for panel links */
.panel-link--active {
  background: rgba(16, 185, 129, 0.08);
  border-color: rgba(16, 185, 129, 0.2);
}

.panel-link--active .panel-link-title {
  color: var(--emerald);
}

.panel-link--active .panel-link-icon {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.2);
}

.panel-link-icon {
  font-size: 20px;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel-link-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.panel-link-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-white);
  transition: color 0.2s;
  line-height: 1.2;
}

.panel-link-desc {
  font-size: 11px;
  color: var(--text-dim);
  line-height: 1.3;
  display: block;
}

.panel-link-arrow {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.2);
  transition: transform 0.2s, color 0.2s;
  flex-shrink: 0;
}


/* MEJORA 3 — Separador visual más elaborado */
.panel-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
  flex-shrink: 0;
}

.pd-line {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.06);
}

.pd-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.2);
  white-space: nowrap;
}

.panel-ctas {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
  flex-shrink: 0;
  position: static !important;
  /* ← línea nueva */
  z-index: auto !important;
  /* ← línea nueva */
}

.panel-cta-primary {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--emerald), #34d399);
  color: #0a0f1e;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.25);
  transition: transform 0.2s, box-shadow 0.2s;
}

.panel-cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(16, 185, 129, 0.35);
}

/* MEJORA 4 — WhatsApp shimmer */
.panel-cta-primary::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(90deg,
      transparent,
      rgba(255, 255, 255, 0.15),
      transparent);
  animation: shimmer 2.5s ease-in-out infinite;
  animation-delay: 1s;
}

@keyframes shimmer {
  0% {
    left: -100%;
  }

  50% {
    left: 150%;
  }

  100% {
    left: 150%;
  }
}

.panel-cta-secondary {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 13px;
  border-radius: 12px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--text-mid);
  font-weight: 500;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.2s;
}

.panel-cta-secondary:hover {
  border-color: rgba(201, 147, 58, 0.3);
  color: var(--gold-light);
}


/* MEJORA 5 — Footer del panel más rico */
.panel-footer {
  margin-top: auto;
  flex-shrink: 0;
}

.panel-verse {
  font-family: 'Cormorant Garamond', serif;
  font-size: 13px;
  font-style: italic;
  color: rgba(201, 147, 58, 0.5);
  text-align: center;
  line-height: 1.5;
  margin-bottom: 12px;
  padding: 0 8px;
}

.pv-quote {
  font-size: 20px;
  line-height: 0;
  vertical-align: -4px;
  margin-right: 2px;
  color: rgba(201, 147, 58, 0.35);
}

.pv-ref {
  display: block;
  font-size: 10px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: 1px;
  color: rgba(201, 147, 58, 0.35);
  margin-top: 4px;
  text-align: right;
}

.panel-footer-text {
  font-size: 11px;
  color: var(--text-dim);
  text-align: center;
  margin-bottom: 16px;
  letter-spacing: 0.3px;
}

.panel-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 14px;
}

.ps-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex: 1;
}

.ps-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--gold-light);
  line-height: 1;
}

.ps-label {
  font-size: 10px;
  color: var(--text-dim);
}

.ps-sep {
  width: 1px;
  height: 32px;
  background: rgba(255, 255, 255, 0.06);
}


/* ── Transiciones Vue ── */

.fade-overlay-enter-active,
.fade-overlay-leave-active {
  transition: opacity 0.3s ease;
}

.fade-overlay-enter-from,
.fade-overlay-leave-to {
  opacity: 0;
}

.slide-panel-enter-active {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.slide-panel-leave-active {
  transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.slide-panel-enter-from,
.slide-panel-leave-to {
  transform: translateX(100%);
}

.panel-link {
  animation: linkFadeIn 0.4s ease both;
}

.panel-link:nth-child(1) {
  animation-delay: 0.05s;
}

.panel-link:nth-child(2) {
  animation-delay: 0.10s;
}

.panel-link:nth-child(3) {
  animation-delay: 0.15s;
}

.panel-link:nth-child(4) {
  animation-delay: 0.20s;
}

.panel-link:nth-child(5) {
  animation-delay: 0.25s;
}

@keyframes linkFadeIn {
  from {
    opacity: 0;
    transform: translateX(16px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* ── Final Mobile Overrides (High Priority) ── */
@media (max-width: 900px) {
  .desktop-only {
    display: none !important;
  }

  .mobile-only {
    display: flex !important;
  }

  .nav-container {
    padding: 0 20px;
  }

  .mobile-menu-panel {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(340px, 85vw);
    z-index: 160;

    /* ← ESTAS 3 LÍNEAS son el fix crítico */
    display: flex;
    flex-direction: column;
    overflow-y: auto;

    padding: 24px;
    background: linear-gradient(160deg, #0f1728 0%, #0a0f1e 100%);
    border-left: 1px solid rgba(201, 147, 58, 0.15);
    box-shadow: -20px 0 60px rgba(0, 0, 0, 0.5);
  }



  .panel-stats {
    padding: 10px;
  }

  .ps-num {
    font-size: 18px;
  }

  .panel-link {
    padding: 10px;
  }

  .panel-link-icon {
    width: 32px;
    height: 32px;
    font-size: 16px;
  }
}

/* Soporte para pantallas muy bajas */
@media (max-height: 700px) {

  .panel-badge,
  .panel-footer-text,
  .panel-link-desc,
  .panel-logo-sub,
  .panel-current-section {
    display: none;
  }

  .panel-nav {
    gap: 4px;
    margin-bottom: 0px;
  }

  .panel-link {
    padding: 10px 12px;
  }

  .panel-header {
    margin-bottom: 12px;
  }

  .panel-divider {
    margin: 12px 0;
  }
}
</style>
