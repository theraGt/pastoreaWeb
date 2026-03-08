<script setup>
/**
 * HeroSection.vue
 * High-impact entry section with headline, stats, and phone mockup.
 */
import PhoneMockup from '../ui/PhoneMockup.vue'
</script>

<template>
  <section class="hero">
    <div class="hero-content">
      <!-- Left: Content -->
      <div class="hero-text">
        <div class="hero-badge">
          <div class="badge-dot"></div>
          📍 Confiado por Iglesias y Ministerios en Guatemala y Centroamérica
        </div>

        <h1>Administra la<br><em>Casa de Dios,</em><br>digitalmente.</h1>

        <p class="hero-sub">
          Pastorea centraliza membresía, privilegios, calendario y
          finanzas de tu congregación en un solo lugar. <br>
          Libera tu agenda de la logística y recupera <br>
          hasta 10 horas semanales.
        </p>

        <div class="hero-micro-hook">
          <span class="hook-item">
            <span class="hook-icon">⚡</span> Implementación en 15 días
          </span>
          <span class="hook-divider">·</span>
          <span class="hook-item">
            <span class="hook-icon">🆓</span> Gratis tu primer mes de uso
          </span>
        </div>

        <div class="hero-actions">
          <a href="#demo" class="btn-emerald">☎ Agenda un Demo Gratis</a>
          <a href="#modules" class="btn-text-link">
            Ver funcionalidades <span class="btn-arrow">→</span>
          </a>
          <a href="#demo-video" class="btn-video-trigger">
            <br> <br> <br>
            <div class="play-circle">▶</div>
            <span>Ver demo</span>
          </a>
        </div>
      </div>

      <!-- Right: Visual -->
      <PhoneMockup />
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-top: 80px;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 64px 80px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 72px;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--emerald-pale);
  border: 1px solid rgba(16, 185, 129, 0.3);
  padding: 6px 16px;
  border-radius: 20px;
  color: var(--emerald);
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 24px;
}

.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--emerald);
  animation: blink 2s infinite;
}

h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(44px, 5vw, 68px);
  font-weight: 700;
  line-height: 1.05;
  color: var(--text-white);
  margin-bottom: 22px;
}

h1 em {
  font-style: italic;
  color: var(--gold-light);
}

.hero-sub {
  font-size: 17px;
  line-height: 1.7;
  color: var(--text-mid);
  margin-bottom: 40px;
}

.hero-micro-hook {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 28px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.hook-item {
  display: inline-flex;
  align-items: center;
}

.hook-icon {
  margin-right: 4px;
}

.hook-divider {
  color: rgba(255, 255, 255, 0.2);
}

.hero-actions {
  display: flex;
  gap: 14px;
  align-items: center;
  flex-wrap: wrap;
}

.btn-text-link {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.55);
  font-weight: 500;
  font-size: 15px;
  padding: 14px 8px;
  transition: color 0.2s;
  display: inline-flex;
  align-items: center;
}

.btn-text-link:hover {
  color: rgba(255, 255, 255, 0.9);
}

.btn-arrow {
  color: var(--emerald);
  margin-left: 4px;
  transition: transform 0.2s ease;
}

.btn-text-link:hover .btn-arrow {
  transform: translateX(4px);
}

.btn-video-trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
}

.btn-video-trigger:hover {
  color: white;
}

.play-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: var(--emerald);
  transition: all 0.2s;
}

.btn-video-trigger:hover .play-circle {
  background: rgba(16, 185, 129, 0.15);
  border-color: var(--emerald);
  box-shadow: 0 0 16px rgba(16, 185, 129, 0.25);
}

.hero-stats {
  display: flex;
  gap: 40px;
  margin-top: 64px;
  padding-top: 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex-wrap: wrap;
}

.stat-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 700;
  line-height: 1;
}

.stat-num.gold {
  color: var(--gold-light);
}

.stat-num.green {
  color: var(--emerald);
}

.stat-num.blue {
  color: var(--blue);
}

.stat-lbl {
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 4px;
}

@media(max-width:900px) {
  .hero {
    padding-top: 100px;
    height: auto;
    min-height: auto;
  }

  .hero-content {
    grid-template-columns: 1fr;
    padding: 20px 20px 60px;
    gap: 40px;
    text-align: center;
  }

  .hero-text {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero-badge {
    font-size: 11px;
    padding: 6px 12px;
    margin-bottom: 20px;
    max-width: 100%;
    line-height: 1.4;
  }

  h1 {
    font-size: clamp(36px, 10vw, 48px);
    margin-bottom: 16px;
  }

  .hero-sub {
    font-size: 15px;
    margin-bottom: 32px;
    line-height: 1.6;
    max-width: 100%;
  }

  .hero-micro-hook {
    justify-content: center;
    margin-bottom: 24px;
  }

  .hero-actions {
    justify-content: center;
    width: 100%;
    flex-direction: column;
    gap: 12px;
  }

  .btn-emerald {
    width: 100%;
    max-width: 320px;
  }

  .hero-stats {
    justify-content: center;
    gap: 24px;
    margin-top: 48px;
    padding-top: 32px;
  }

  .stat-num {
    font-size: 28px;
  }
}
</style>
