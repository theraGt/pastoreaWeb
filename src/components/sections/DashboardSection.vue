<script setup>
/**
 * DashboardSection.vue
 * Dashboard overview with KPIs and participation progress bars.
 */
import { kpis } from '../../data/kpis'
import { progress } from '../../data/progress'
import KpiCard from '../ui/KpiCard.vue'
import ProgressBar from '../ui/ProgressBar.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: headerEl, isVisible: headerVisible } = useFadeUp()
const { el: progEl, isVisible: progVisible } = useFadeUp()
</script>

<template>
  <section class="dash-section">
    <div class="dash-inner">
      <div ref="headerEl" class="dash-header fu" :class="{ vis: headerVisible }">
        <SectionLabel text="Dashboard Pastoral" color="blue" center />
        <h2 class="sec-title text-center">
          El pulso real de tu iglesia,<br><span class="g-tri">siempre disponible.</span>
        </h2>
        <p class="dash-subtitle">
          Lo que antes tomaba horas de revisión, 
          ahora lo ves en segundos. Sin buscar, 
          sin preguntar — la información llega a ti.
        </p>
      </div>

      <div class="kpi-row">
        <KpiCard 
          v-for="(kpi, idx) in kpis" 
          :key="idx" 
          v-bind="kpi" 
          :delay="`fu-d${idx % 4}`"
        >
          <template v-if="idx === 3" #action>
            <a href="#demo" class="kpi-action-link">
              Ver quiénes son →
            </a>
          </template>
        </KpiCard>
      </div>

      <div 
        ref="progEl" 
        class="prog-section fu" 
        :class="{ vis: progVisible }"
      >
        <div class="prog-header">
          <div class="prog-title">Participación por Ministerio</div>
          <div class="prog-meta">
            <span class="prog-date">Marzo 2025</span>
            <span class="prog-sep">•</span>
            <a href="#" class="prog-export">↓ Exportar PDF</a>
          </div>
        </div>
        
        <ProgressBar 
          v-for="(bar, idx) in progress" 
          :key="idx" 
          v-bind="bar" 
        />

        <div class="next-event-widget">
          <div class="nev-header">
            <span class="nev-icon">📅</span>
            <span class="nev-label">Próximo evento</span>
            <span class="nev-badge">Hoy</span>
          </div>
          <div class="nev-body">
            <div class="nev-title">Servicio Dominical</div>
            <div class="nev-time">Dom 9 mar · 9:00 AM · Templo Principal</div>
          </div>
          <div class="nev-status">
            <div class="nev-status-item confirmed">
              <span class="nev-status-dot"></span>
              12 privilegios confirmados
            </div>
            <div class="nev-status-item pending">
              <span class="nev-status-dot"></span>
              2 pendientes de confirmar
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dash-section {
    padding: 100px 64px;
    background: var(--bg-primary);
    position: relative;
}

.dash-section::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 80px;
    background: linear-gradient(to bottom, transparent, var(--bg-surface));
    pointer-events: none;
}

.dash-inner {
    max-width: 1100px;
    margin: 0 auto;
}

.dash-header {
    text-align: center;
    margin-bottom: 64px;
}

.sec-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(34px, 4vw, 52px);
    font-weight: 700;
    line-height: 1.1;
    color: var(--text-white);
    margin-bottom: 18px;
}

.text-center {
    text-align: center;
}

.dash-subtitle {
    font-size: 16px;
    color: var(--text-mid);
    line-height: 1.7;
    max-width: 500px;
    margin: 16px auto 56px;
    text-align: center;
}

.kpi-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 32px;
}

.prog-section {
    background: var(--bg-surface);
    border-radius: 20px;
    padding: 28px;
    border: 1px solid rgba(255, 255, 255, 0.06);
}

.prog-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.prog-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--text-white);
}

.prog-meta {
    display: flex;
    align-items: center;
}

.prog-date {
    font-size: 12px;
    color: var(--text-dim);
    font-weight: 500;
}

.prog-sep {
    color: var(--text-dim);
    margin: 0 8px;
}

.prog-export {
    font-size: 12px;
    font-weight: 600;
    color: var(--emerald);
    text-decoration: none;
    transition: opacity 0.2s;
}

.prog-export:hover {
    opacity: 0.7;
}

/* Next Event Widget */
.next-event-widget {
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.nev-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
}

.nev-icon {
    font-size: 14px;
}

.nev-label {
    font-size: 11px;
    font-weight: 700;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 1px;
}

.nev-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 10px;
    background: rgba(16, 185, 129, 0.12);
    border: 1px solid rgba(16, 185, 129, 0.25);
    color: var(--emerald);
    margin-left: auto;
}

.nev-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--text-white);
    margin-bottom: 4px;
}

.nev-time {
    font-size: 12px;
    color: var(--text-dim);
    margin-bottom: 12px;
}

.nev-status {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

.nev-status-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
}

.nev-status-item.confirmed {
    color: var(--emerald);
}

.nev-status-item.pending {
    color: var(--warning);
}

.nev-status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
}

@media(max-width:900px) {
    .dash-section {
        padding: 60px 24px;
    }
    .kpi-row {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
