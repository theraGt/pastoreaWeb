<script setup>
/**
 * KpiCard.vue
 * Dashboard KPI card component.
 */
import { useFadeUp } from '../../composables/useFadeUp'

defineProps({
  icon: String,
  value: String,
  label: String,
  delta: String,
  deltaType: {
    type: String,
    default: 'neutral'
  },
  color: String,
  delay: String
})

const { el, isVisible } = useFadeUp()
</script>

<template>
  <div 
    ref="el"
    class="kpi-card fu" 
    :class="[`k-${color}`, delay, { vis: isVisible }]"
  >
    <div class="kpi-icon">{{ icon }}</div>
    <div class="kpi-val">{{ value }}</div>
    <div class="kpi-lbl">{{ label }}</div>
    <div 
      class="kpi-delta" 
      :class="{ 
        'delta-up': deltaType === 'up', 
        'delta-down': deltaType === 'down' 
      }"
      :style="deltaType === 'neutral' ? { color: 'var(--text-dim)' } : null"
    >
      {{ delta }}
    </div>
    <slot name="action"></slot>
  </div>
</template>

<style scoped>
.kpi-card {
    border-radius: 16px;
    padding: 24px;
    background: var(--bg-surface);
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: all 0.25s, opacity 0.65s, transform 0.65s;
}

.kpi-card:hover {
    transform: translateY(-3px);
}

.kpi-card.k-gold:hover {
    border-color: rgba(201, 147, 58, 0.4);
    box-shadow: 0 8px 32px rgba(201, 147, 58, 0.1);
}

.kpi-card.k-green:hover {
    border-color: rgba(16, 185, 129, 0.4);
    box-shadow: 0 8px 32px rgba(16, 185, 129, 0.1);
}

.kpi-card.k-blue:hover {
    border-color: rgba(59, 130, 246, 0.4);
    box-shadow: 0 8px 32px rgba(59, 130, 246, 0.1);
}

.kpi-card.k-red:hover {
    border-color: rgba(224, 92, 92, 0.4);
    box-shadow: 0 8px 32px rgba(224, 92, 92, 0.1);
}

.kpi-icon {
    font-size: 28px;
    margin-bottom: 12px;
}

.kpi-val {
    font-family: 'Cormorant Garamond', serif;
    font-size: 40px;
    font-weight: 700;
    line-height: 1;
}

.kpi-card.k-gold .kpi-val { color: var(--gold-light); }
.kpi-card.k-green .kpi-val { color: var(--emerald); }
.kpi-card.k-blue .kpi-val { color: var(--blue); }
.kpi-card.k-red .kpi-val { color: #E05C5C; }

.kpi-lbl {
    font-size: 12px;
    color: var(--text-dim);
    margin-top: 4px;
}

.kpi-delta {
    font-size: 11px;
    margin-top: 8px;
    font-weight: 600;
}

.delta-up { color: var(--emerald); }
.delta-down { color: #E05C5C; }

.kpi-action-link {
  display: block;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(224, 92, 92, 0.15);
  font-size: 12px;
  font-weight: 600;
  color: #E05C5C;
  text-decoration: none;
  transition: all 0.2s;
}

.kpi-action-link:hover {
  color: rgba(224, 92, 92, 0.8);
  letter-spacing: 0.3px;
}
</style>
