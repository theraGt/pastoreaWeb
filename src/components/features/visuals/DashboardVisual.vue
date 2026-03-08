<script setup>
/**
 * DashboardVisual.vue
 * Visual component showing a mini executive dashboard with KPIs and progress bars.
 */
const kpis = [
  { value: '247', label: 'Miembros activos', color: 'gold', change: '+12%', trend: 'up' },
  { value: '94%', label: 'Asistencia', color: 'emerald', change: '+3%', trend: 'up' },
  { value: '12', label: 'Ministerios', color: 'blue', change: 'estable', trend: 'stable' },
  { value: '3', label: 'En riesgo', color: 'danger', change: 'atención', trend: 'alert' },
]

const ministries = [
  { name: 'Damas', percent: 82 },
  { name: 'Jóvenes', percent: 75 },
  { name: 'Alabanza', percent: 91 },
]
</script>

<template>
  <div class="dashboard-visual">
    <!-- KPIs -->
    <div class="kpi-grid">
      <div v-for="(kpi, idx) in kpis" :key="idx" class="kpi-card" :class="`kpi-${kpi.color}`">
        <span class="kpi-value">{{ kpi.value }}</span>
        <span class="kpi-label">{{ kpi.label }}</span>
        <span class="kpi-change" :class="kpi.trend">
          <template v-if="kpi.trend === 'up'">↑</template>
          <template v-else-if="kpi.trend === 'alert'">⚠</template>
          <template v-else>→</template>
          {{ kpi.change }}
        </span>
      </div>
    </div>

    <!-- Progress Bars -->
    <div class="ministry-bars">
      <div class="bars-header">Participación por Ministerio</div>
      <div v-for="(min, idx) in ministries" :key="idx" class="ministry-row">
        <div class="ministry-info">
          <span class="ministry-name">{{ min.name }}</span>
          <span class="ministry-percent">{{ min.percent }}%</span>
        </div>
        <div class="ministry-bar">
          <div class="ministry-fill" :style="{ width: `${min.percent}%` }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-visual {
  width: 100%;
  max-width: 100%;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.kpi-card {
  background: var(--bg-surface);
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
}

.kpi-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 14px 14px 0 0;
}

.kpi-gold::before { background: var(--gold); }
.kpi-emerald::before { background: var(--emerald); }
.kpi-blue::before { background: var(--blue); }
.kpi-danger::before { background: var(--danger); }

.kpi-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
}

.kpi-gold .kpi-value { color: var(--gold-light); }
.kpi-emerald .kpi-value { color: var(--emerald); }
.kpi-blue .kpi-value { color: var(--blue); }
.kpi-danger .kpi-value { color: var(--danger); }

.kpi-label {
  font-size: 11px;
  color: var(--text-dim);
}

.kpi-change {
  font-size: 10px;
  font-weight: 700;
  margin-top: 4px;
}

.kpi-change.up {
  color: var(--emerald);
}

.kpi-change.stable {
  color: var(--text-mid);
}

.kpi-change.alert {
  color: var(--danger);
}

/* Ministry Bars */
.ministry-bars {
  background: var(--bg-surface);
  border: 1px solid rgba(59, 130, 246, 0.15);
  border-radius: 16px;
  padding: 18px;
}

.bars-header {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 14px;
}

.ministry-row {
  margin-bottom: 12px;
}

.ministry-row:last-child {
  margin-bottom: 0;
}

.ministry-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.ministry-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-white);
}

.ministry-percent {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-mid);
}

.ministry-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  overflow: hidden;
}

.ministry-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--emerald), #34d399);
  border-radius: 4px;
  transition: width 0.5s ease;
}

@media (max-width: 768px) {
  .kpi-grid {
    gap: 8px;
  }
  .kpi-card {
    padding: 12px;
  }
  .kpi-value {
    font-size: 24px;
  }
  .ministry-bars {
    padding: 14px;
  }
  .ministry-name, .ministry-percent {
    font-size: 12px;
  }
}
</style>
