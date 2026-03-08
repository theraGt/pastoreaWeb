<script setup>
/**
 * ProblemSection.vue
 * Grid of problem cards explaining the 'why' of the product.
 */
import { problems } from '../../data/problems'
import ProblemCard from '../ui/ProblemCard.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: titleEl, isVisible: titleVisible } = useFadeUp()
const { el: subEl, isVisible: subVisible } = useFadeUp()
</script>

<template>
  <section class="problem">
    <div class="sec-inner">
      <SectionLabel text="El problema real" color="gold" class="fu" :class="{ vis: titleVisible }" ref="titleEl" />

      <h2 ref="titleEl" class="sec-title fu fu-d1" :class="{ vis: titleVisible }">
        ¿Te suena familiar<br>alguno de estos escenarios?
      </h2>

      <p ref="subEl" class="sec-sub fu fu-d2" :class="{ vis: subVisible }">
        Los líderes más dedicados pierden horas preciosas en logística que debería automatizarse.
      </p>

      <div class="problem-grid">
        <ProblemCard v-for="(prob, idx) in problems" :key="idx" v-bind="prob" />
      </div>

      <!-- Tabla comparativa -->
      <div class="comparison-table">
        <div class="ct-header">
          <SectionLabel text="La diferencia es clara" color="gold" :center="true" />
          <h3 class="ct-title">Antes y después de Pastorea</h3>
        </div>

        <div class="ct-grid">
          <!-- Header row -->
          <div class="ct-row ct-head-row">
            <div class="ct-col-situation">Situación</div>
            <div class="ct-col-before">
              <span class="before-badge">❌ Sin Pastorea</span>
            </div>
            <div class="ct-col-after">
              <span class="after-badge">✓ Con Pastorea</span>
            </div>
          </div>

          <!-- Row 1 -->
          <div class="ct-row">
            <div class="ct-col-situation">
              <span class="ct-icon">🎼</span> Privilegios
            </div>
            <div class="ct-col-before">
              Confirmaciones tardías y olvidos el domingo
            </div>
            <div class="ct-col-after">
              Notificación push + confirmación en un toque
            </div>
          </div>

          <!-- Row 2 -->
          <div class="ct-row">
            <div class="ct-col-situation">
              <span class="ct-icon">🐑</span> Asistencia
            </div>
            <div class="ct-col-before">
              "Creo que el hermano no vino esta semana"
            </div>
            <div class="ct-col-after">
              Semáforo de salud espiritual en tiempo real
            </div>
          </div>

          <!-- Row 3 -->
          <div class="ct-row">
            <div class="ct-col-situation">
              <span class="ct-icon">💰</span> Finanzas
            </div>
            <div class="ct-col-before">
              Horas cuadrando sobres y celdas de Excel
            </div>
            <div class="ct-col-after">
              Reporte automático al terminar el servicio
            </div>
          </div>

          <!-- Row 4 -->
          <div class="ct-row">
            <div class="ct-col-situation">
              <span class="ct-icon">📅</span> Calendario
            </div>
            <div class="ct-col-before">
              Conflictos descubiertos el mismo día del evento
            </div>
            <div class="ct-col-after">
              Vista unificada con reserva de espacios
            </div>
          </div>
        </div>
      </div>

      <!-- Section Bridge -->
      <div class="section-bridge">
        <div class="bridge-line"></div>
        <blockquote class="bridge-quote">
          "El ministerio es para cuidar personas,<br>
          no para pelear con la logística."
        </blockquote>
        <p class="bridge-sub">
          Deja que Pastorea ordene tu administración mientras
          tú te enfocas en el Reino.
        </p>
        <a href="#modules" class="bridge-cta">
          Ver cómo lo resolvemos →
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem {
  padding: 100px 64px;
  background: var(--bg-deep);
}

.sec-inner {
  max-width: 1100px;
  margin: 0 auto;
}

.sec-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(34px, 4vw, 52px);
  font-weight: 700;
  line-height: 1.1;
  color: var(--text-white);
  margin-bottom: 18px;
}

.sec-sub {
  font-size: 16px;
  color: var(--text-mid);
  line-height: 1.7;
  max-width: 520px;
  margin-bottom: 56px;
}

.problem-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

/* Comparison Table */
.comparison-table {
  max-width: 900px;
  margin: 64px auto;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 20px;
  overflow: hidden;
}

.ct-header {
  padding: 32px 24px 0;
}

.ct-title {
  font-family: 'Cormorant Garamond', serif;
  text-align: center;
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 700;
  color: var(--text-white);
  margin-bottom: 32px;
}

.ct-grid {
  display: flex;
  flex-direction: column;
}

.ct-row {
  display: grid;
  grid-template-columns: 1.2fr 2fr 2fr;
  gap: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding: 16px 24px;
  align-items: center;
  transition: background 0.2s;
}

.ct-row:hover {
  background: rgba(255, 255, 255, 0.03);
}

.ct-row:last-child {
  border-bottom: none;
}

.ct-head-row {
  background: rgba(255, 255, 255, 0.04);
  padding: 14px 24px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.ct-col-situation {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-white);
  display: flex;
  align-items: center;
  gap: 8px;
}

.ct-col-before {
  font-size: 13px;
  color: rgba(224, 92, 92, 0.8);
  padding-left: 16px;
  border-left: 1px solid rgba(255, 255, 255, 0.05);
}

.ct-col-after {
  font-size: 13px;
  color: var(--emerald);
  padding-left: 16px;
  border-left: 1px solid rgba(255, 255, 255, 0.05);
  font-weight: 500;
}

.before-badge {
  background: rgba(224, 92, 92, 0.1);
  color: #E05C5C;
  border: 1px solid rgba(224, 92, 92, 0.2);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

.after-badge {
  background: rgba(16, 185, 129, 0.1);
  color: var(--emerald);
  border: 1px solid rgba(16, 185, 129, 0.2);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

/* Section Bridge */
.section-bridge {
  text-align: center;
  max-width: 620px;
  margin: 72px auto 0;
  padding: 48px 32px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
}

.bridge-line {
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, var(--gold), var(--emerald));
  border-radius: 1px;
  margin: 0 auto 28px;
}

.bridge-quote {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(22px, 2.5vw, 30px);
  font-style: italic;
  color: var(--text-white);
  line-height: 1.4;
  margin-bottom: 16px;
  border: none;
  padding: 0;
}

.bridge-sub {
  font-size: 15px;
  color: var(--text-mid);
  margin-bottom: 28px;
}

.bridge-cta {
  font-size: 14px;
  font-weight: 600;
  color: var(--emerald);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: gap 0.2s ease;
}

.bridge-cta:hover {
  gap: 12px;
}

@media(max-width:1100px) {
  .problem-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media(max-width:700px) {
  .problem {
    padding: 60px 24px;
  }

  .sec-title,
  .sec-sub {
    text-align: center;
    margin-left: auto;
    margin-right: auto;
  }

  .problem-grid {
    grid-template-columns: 1fr;
  }

  .ct-row {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 16px;
  }

  .ct-head-row {
    display: none;
  }

  .ct-col-before,
  .ct-col-after {
    border-left: none;
    padding-left: 0;
    padding-top: 4px;
  }

  .ct-col-situation {
    font-weight: 700;
  }
}
</style>
