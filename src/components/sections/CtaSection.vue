<script setup>
/**
 * CtaSection.vue
 * Final Call to Action section inviting users to schedule a demo.
 */
</script>

<template>
  <section class="cta-final" id="demo">
    <div class="cta-final-inner">
      <!-- 1. Value Summary -->
      <div class="cta-value-summary">
        <div class="cvs-item">
          <div class="cvs-icon">🐑</div>
          <div class="cvs-label">Cuidado Pastoral</div>
          <div class="cvs-desc">Semáforo de asistencia en tiempo real</div>
        </div>
        <div class="cvs-divider"></div>
        <div class="cvs-item">
          <div class="cvs-icon">📅</div>
          <div class="cvs-label">Organización Total</div>
          <div class="cvs-desc">Calendario y privilegios sin conflictos</div>
        </div>
        <div class="cvs-divider"></div>
        <div class="cvs-item">
          <div class="cvs-icon">💰</div>
          <div class="cvs-label">Mayordomía</div>
          <div class="cvs-desc">Reportes financieros automáticos en Q</div>
        </div>
        <div class="cvs-divider"></div>
        <div class="cvs-item">
          <div class="cvs-icon">🚀</div>
          <div class="cvs-label">Implementación guiada</div>
          <div class="cvs-desc">Funcionando en 4 semanas garantizado</div>
        </div>
      </div>

      <!-- 2. Headline -->
      <h2 class="cta-headline">
        Menos logística, más pastoreo.
        <br>
        <span class="cta-headline-sub">Comienza hoy mismo.</span>
      </h2>

      <!-- 3. Subtitle -->
      <p class="cta-sub">
        Una llamada de 30 minutos es todo lo que necesitas. 
        Te mostramos cómo tu iglesia puede funcionar 
        con orden total desde el primer domingo.
      </p>

      <!-- 4. Social Proof -->
      <div class="cta-social-proof">
        <div class="proof-avatars">
          <div class="proof-av" style="background:#10b981">PM</div>
          <div class="proof-av" style="background:#C9933A">SR</div>
          <div class="proof-av" style="background:#3b82f6">JH</div>
          <div class="proof-av" style="background:#9B59B6">MC</div>
          <div class="proof-av proof-more">+46</div>
        </div>
        <p class="proof-text">
          Únete a las <strong>50+ iglesias</strong> que ya 
          pastorean con orden en Guatemala y Centroamérica.
        </p>
      </div>

      <!-- 5. Actions -->
      <div class="cta-actions">
        <div class="cta-btn-group">
          <a href="https://wa.me/50200000000?text=Hola%2C%20quiero%20un%20demo%20de%20Pastorea" 
             class="btn-emerald cta-btn-main">
            📲 Agenda por WhatsApp
          </a>
          <p class="cta-btn-micro">
            ⚡ Atención personalizada · Respuesta inmediata
          </p>
        </div>
        <a href="mailto:demo@pastorea.app" class="btn-ghost">
          ✉ Escríbenos por email
        </a>
      </div>

      <!-- 6. Guarantees -->
      <div class="cta-guarantees">
        <span class="cta-guarantee-item">
          <span class="gi-icon">✓</span> Sin compromisos
        </span>
        <span class="cta-g-sep">·</span>
        <span class="cta-guarantee-item">
          <span class="gi-icon">✓</span> Demo completamente gratuito
        </span>
        <span class="cta-g-sep">·</span>
        <span class="cta-guarantee-item">
          <span class="gi-icon">⚡</span> Respuesta en menos de 2 horas
        </span>
        <span class="cta-g-sep">·</span>
        <span class="cta-guarantee-item">
          <span class="gi-icon">🇬🇹</span> Equipo guatemalteco
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-final {
    padding: 120px 64px;
    background: var(--bg-deep);
    text-align: center;
    position: relative;
    overflow: hidden;
}

.cta-final::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(
      ellipse 50% 60% at 50% 100%,
      rgba(201,147,58,0.08),
      transparent 70%
    ),
    radial-gradient(
      ellipse 30% 40% at 20% 50%,
      rgba(16,185,129,0.06),
      transparent 60%
    ),
    radial-gradient(
      ellipse 30% 40% at 80% 50%,
      rgba(59,130,246,0.05),
      transparent 60%
    );
  pointer-events: none;
}

.cta-final-inner {
    position: relative;
    z-index: 1;
    max-width: 900px;
    margin: 0 auto;
}

/* Value Summary */
.cta-value-summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  flex-wrap: wrap;
  margin-bottom: 64px;
  padding: 28px 40px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 16px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

.cvs-item {
  text-align: center;
  padding: 0 32px;
  flex: 1;
  min-width: 160px;
}

.cvs-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.cvs-label {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-white);
  margin-bottom: 4px;
}

.cvs-desc {
  font-size: 11px;
  color: var(--text-dim);
  line-height: 1.4;
}

.cvs-divider {
  width: 1px;
  height: 48px;
  background: rgba(255,255,255,0.08);
  flex-shrink: 0;
}

/* Headline & Sub */
.cta-headline {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(42px, 5vw, 68px);
  font-weight: 700;
  color: var(--text-white);
  line-height: 1.1;
  margin-bottom: 20px;
}

.cta-headline-sub {
  font-style: italic;
  color: var(--gold-light);
  display: block;
}

.cta-sub {
  font-size: 18px;
  color: var(--text-mid);
  max-width: 560px;
  margin: 0 auto 16px;
  line-height: 1.7;
  text-align: center;
}

/* Social Proof */
.cta-social-proof {
  display: flex;
  align-items: center;
  gap: 14px;
  justify-content: center;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.proof-avatars {
  display: flex;
}

.proof-av {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: white;
  border: 2px solid var(--bg-deep);
  margin-left: -8px;
}

.proof-av:first-child {
  margin-left: 0;
}

.proof-more {
  background: rgba(255,255,255,0.1);
  border: 2px solid rgba(255,255,255,0.15);
  font-size: 10px;
  color: var(--text-mid);
}

.proof-text {
  font-size: 14px;
  color: var(--text-mid);
}

.proof-text strong {
  color: var(--text-white);
  font-weight: 700;
}

/* Actions Group */
.cta-actions {
    display: flex;
    gap: 14px;
    justify-content: center;
    align-items: flex-start;
    flex-wrap: wrap;
}

.cta-btn-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.cta-btn-main {
  padding: 16px 36px;
  font-size: 16px;
}

.cta-btn-micro {
  font-size: 11px;
  color: rgba(255,255,255,0.35);
  margin-top: 8px;
  letter-spacing: 0.3px;
}

.btn-ghost {
  height: 52px;
  display: flex;
  align-items: center;
  padding: 0 24px;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  color: var(--text-mid);
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.btn-ghost:hover {
  background: rgba(255,255,255,0.05);
  border-color: rgba(255,255,255,0.2);
}

/* Guarantees */
.cta-guarantees {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 24px;
}

.cta-guarantee-item {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  display: flex;
  align-items: center;
  gap: 5px;
}

.gi-icon {
  font-size: 12px;
}

.cta-g-sep {
  color: rgba(255,255,255,0.15);
  font-size: 14px;
}

@media(max-width:768px) {
    .cta-final {
        padding: 80px 24px;
    }
    
    .cta-value-summary {
        display: grid;
        grid-template-columns: 1fr 1fr;
        padding: 24px;
    }

    .cvs-item {
        padding: 16px 8px;
    }

    .cvs-divider {
        display: none;
    }

    .cta-guarantees {
        flex-direction: column;
        gap: 8px;
    }

    .cta-g-sep {
        display: none;
    }
}
</style>
