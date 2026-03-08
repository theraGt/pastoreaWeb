<script setup>
/**
 * FeatureBentoCard.vue
 * Bento grid card component for FeaturesSection.
 */
import { computed } from 'vue'
import { useFadeUp } from '../../composables/useFadeUp'
import SemaforoVisual from './visuals/SemaforoVisual.vue'
import CalendarVisual from './visuals/CalendarVisual.vue'
import PrivilegiosVisual from './visuals/PrivilegiosVisual.vue'
import FinanzasVisual from './visuals/FinanzasVisual.vue'
import EscuelaVisual from './visuals/EscuelaVisual.vue'
import DashboardVisual from './visuals/DashboardVisual.vue'

const props = defineProps({
  index: Number,
  label: String,
  title: String,
  text: String,
  tags: Array,
  tagColor: {
    type: String,
    default: 'gold'
  },
  visual: String,
  size: {
    type: String,
    default: 'normal' // normal, wide, tall, large, full
  }
})

const { el, isVisible } = useFadeUp()

const visualComponent = computed(() => {
  const components = {
    SemaforoVisual,
    CalendarVisual,
    PrivilegiosVisual,
    FinanzasVisual,
    EscuelaVisual,
    DashboardVisual
  }
  return components[props.visual]
})
</script>

<template>
  <div 
    ref="el"
    class="bento-card fu"
    :class="[`bento-${size}`, `bento-${tagColor}`, { vis: isVisible }]"
  >
    <div class="bento-content">
      <p class="bento-label" :class="`label-${tagColor}`">{{ label }}</p>
      <h3 class="bento-title">{{ title }}</h3>
      <p class="bento-text">{{ text }}</p>
      
      <div class="bento-tags">
        <span v-for="(tag, idx) in tags" :key="idx" class="feature-tag">
          {{ tag }}
        </span>
      </div>
    </div>
    
    <div class="bento-visual">
      <component :is="visualComponent" />
    </div>
  </div>
</template>

<style scoped>
.bento-card {
  background: var(--bg-surface);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 28px;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;
  position: relative;
}

.bento-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 24px 24px 0 0;
  opacity: 0.6;
}

.bento-gold::before { background: linear-gradient(90deg, var(--gold), var(--gold-light)); }
.bento-green::before { background: linear-gradient(90deg, var(--emerald), #34d399); }
.bento-blue::before { background: linear-gradient(90deg, var(--blue), #93c5fd); }

.bento-card:hover {
  transform: translateY(-4px);
}

.bento-large {
  grid-column: span 2;
  grid-row: span 2;
}

.bento-wide {
  grid-column: span 2;
}

.bento-tall {
  grid-row: span 2;
}

.bento-full {
  grid-column: span 4;
}

.bento-content {
  margin-bottom: 20px;
}

.bento-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.label-gold { color: var(--gold); }
.label-green { color: var(--emerald); }
.label-blue { color: var(--blue); }

.bento-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(22px, 2vw, 28px);
  font-weight: 700;
  line-height: 1.2;
  color: var(--text-white);
  margin-bottom: 10px;
  white-space: pre-line;
}

.bento-text {
  font-size: 13px;
  color: var(--text-mid);
  line-height: 1.6;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bento-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.feature-tag {
  font-size: 10px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--text-mid);
}

.bento-visual {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-top: auto;
}

.bento-large .bento-visual {
  align-items: center;
  justify-content: center;
}

.bento-large .bento-content {
  margin-bottom: 16px;
}

.bento-large .bento-title {
  font-size: clamp(24px, 2.5vw, 32px);
}

.bento-full .bento-content {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 0;
}

.bento-full .bento-text {
  margin-bottom: 0;
  -webkit-line-clamp: 1;
}

.bento-full .bento-tags {
  margin-left: auto;
}

/* Animations */
.fu {
  opacity: 0;
  transform: translateY(20px);
}

.fu.vis {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.bento-card:nth-child(1) .fu.vis { transition-delay: 0s; }
.bento-card:nth-child(2) .fu.vis { transition-delay: 0.1s; }
.bento-card:nth-child(3) .fu.vis { transition-delay: 0.15s; }
.bento-card:nth-child(4) .fu.vis { transition-delay: 0.2s; }
.bento-card:nth-child(5) .fu.vis { transition-delay: 0.25s; }
.bento-card:nth-child(6) .fu.vis { transition-delay: 0.3s; }

@media (max-width: 1024px) {
  .bento-large {
    grid-column: span 2;
    grid-row: span 1;
  }
  
  .bento-full {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .bento-card {
    grid-column: span 1 !important;
    grid-row: span 1 !important;
  }
  
  .bento-content {
    margin-bottom: 16px;
  }
  
  .bento-full .bento-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .bento-full .bento-tags {
    margin-left: 0;
  }
}
</style>
