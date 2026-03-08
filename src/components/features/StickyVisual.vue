<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import SemaforoVisual from './visuals/SemaforoVisual.vue'
import CalendarVisual from './visuals/CalendarVisual.vue'
import PrivilegiosVisual from './visuals/PrivilegiosVisual.vue'
import FinanzasVisual from './visuals/FinanzasVisual.vue'
import EscuelaVisual from './visuals/EscuelaVisual.vue'
import DashboardVisual from './visuals/DashboardVisual.vue'

const props = defineProps({
  activeIndex: {
    type: Number,
    default: 0
  }
})

const visuals = [
  SemaforoVisual,
  CalendarVisual,
  PrivilegiosVisual,
  FinanzasVisual,
  EscuelaVisual,
  DashboardVisual
]

const internalIndex = ref(0)
const showContent = ref(true)
const isFlashing = ref(false)
const scrollDirection = ref('down')
const prevIndex = ref(0)

const activeVisual = computed(() => {
  return visuals[internalIndex.value] || visuals[0]
})

watch(() => props.activeIndex, async (newIndex) => {
  const newDir = newIndex > prevIndex.value ? 'down' : 'up'
  scrollDirection.value = '' 
  await nextTick()
  scrollDirection.value = newDir
  prevIndex.value = newIndex
  
  // Paso 1: Fade Out
  showContent.value = false
  
  setTimeout(() => {
    // Paso 2: Flash y actualización de contenido
    isFlashing.value = true
    internalIndex.value = newIndex
    
    setTimeout(() => {
      isFlashing.value = false
      // Paso 3: Fade In
      showContent.value = true
    }, 80)
    
  }, 150)
}, { immediate: true })

const scrollToModule = (index) => {
  const items = document.querySelectorAll('.feature-scroll-item')
  if (items[index]) {
    items[index].scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

// Old labels and descriptions removed as requested in Cambio 5

const visualColors = [
  '#10b981',
  '#3b82f6',
  '#C9933A',
  '#39FF14',
  '#3b82f6',
  '#10b981'
]

const visualColorsRGB = [
  '16, 185, 129',
  '59, 130, 246',
  '201, 147, 58',
  '57, 255, 20',
  '59, 130, 246',
  '16, 185, 129'
]

import { features } from '../../data/features'

const currentFeature = computed(() => features[props.activeIndex])
</script>

<template>
  <div class="sticky-visual">
    <div class="phone-mockup" :class="{ transitioning: !showContent }">
      <div 
        class="phone-frame"
        :class="[scrollDirection, { 'is-flashing': isFlashing }]"
        :style="{ 
          '--accent-color': visualColors[activeIndex],
          '--accent-rgb': visualColorsRGB[activeIndex]
        }"
      >
        <div class="phone-notch"></div>
        <div class="phone-screen">
          <!-- Badge dinámico (overlay, fuera del scroll) -->
          <div 
            class="phone-status-badge"
            :key="internalIndex"
            :style="{ 
              borderColor: `rgba(${visualColorsRGB[internalIndex]}, 0.3)`,
              background: `rgba(${visualColorsRGB[internalIndex]}, 0.12)`,
              color: visualColors[internalIndex]
            }"
          >
            {{ features[internalIndex].badgeText }}
          </div>

          <div 
            class="phone-content-inner"
            :class="{ 'content-visible': showContent }"
          >
            <component :is="activeVisual" />
          </div>
        </div>
      </div>
    </div>
    
    <div class="visual-controls">
      <div class="module-counter">
        <span class="counter-current" :style="{ color: visualColors[activeIndex] }">
          {{ String(activeIndex + 1).padStart(2, '0') }}
        </span>
        <span class="counter-sep">/</span>
        <span class="counter-total">06</span>
      </div>

      <div class="progress-dots">
        <button 
          v-for="(feature, i) in features" 
          :key="i"
          class="prog-dot"
          :class="{ active: activeIndex === i }"
          :style="{ '--dot-color': visualColors[i] }"
          @click="scrollToModule(i)"
          :aria-label="feature.label"
        ></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sticky-visual {
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes slideOutLeft {
  from { opacity: 1; transform: translateX(0) scale(1); }
  to { opacity: 0; transform: translateX(-40px) scale(0.95); }
}

@keyframes slideOutRight {
  from { opacity: 1; transform: translateX(0) scale(1); }
  to { opacity: 0; transform: translateX(40px) scale(0.95); }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.phone-mockup {
  perspective: 1000px;
  transition: transform 0.3s ease;
}

.phone-mockup.transitioning .phone-frame {
  transform: rotateY(-8deg) rotateX(4deg) scale(0.98);
}

.phone-frame {
  width: 280px;
  height: 560px;
  background: var(--bg-surface);
  border-radius: 40px;
  border: 2px solid var(--accent-color, rgba(201, 147, 58, 0.3));
  padding: 12px;
  box-shadow: 
    0 40px 80px rgba(0, 0, 0, 0.5),
    0 0 40px rgba(var(--accent-rgb), 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  transform: rotateY(-5deg) rotateX(2deg);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.6s ease;
  position: relative;
}

.phone-frame.is-flashing::after {
  content: '';
  position: absolute;
  inset: 12px;
  border-radius: 32px;
  background: rgba(var(--accent-rgb), 0.3);
  z-index: 10;
  pointer-events: none;
  animation: flashEffect 0.08s ease;
}

@keyframes flashEffect {
  from { opacity: 0; }
  to { opacity: 1; }
}

.phone-frame.down {
  animation: phoneTiltDown 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.phone-frame.up {
  animation: phoneTiltUp 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@keyframes phoneTiltDown {
  0% { transform: rotateY(-5deg) rotateX(2deg); }
  50% { transform: rotateY(-12deg) rotateX(8deg) translateY(-5px); }
  100% { transform: rotateY(-5deg) rotateX(2deg); }
}

@keyframes phoneTiltUp {
  0% { transform: rotateY(-5deg) rotateX(2deg); }
  50% { transform: rotateY(2deg) rotateX(-4deg) translateY(5px); }
  100% { transform: rotateY(-5deg) rotateX(2deg); }
}

.phone-mockup:hover .phone-frame {
  transform: rotateY(0deg) rotateX(0deg);
  box-shadow: 
    0 50px 100px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.phone-notch {
  width: 80px;
  height: 22px;
  background: var(--bg-deep);
  border-radius: 12px;
  margin: 0 auto 10px;
}

.phone-screen {
  background: #1a2540;
  border-radius: 32px;
  height: 510px;
  overflow: hidden;
  position: relative;
}

.phone-content-inner {
  height: 100%;
  width: 100%;
  padding: 30px 8px 8px;
  overflow-y: auto;
  overflow-x: hidden;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.phone-content-inner.content-visible {
  opacity: 1;
  transform: translateY(0);
}

.phone-status-badge {
    position: absolute;
    top: 8px;
    right: 8px;
    font-size: 10px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    border: 1px solid transparent;
    z-index: 10;
    opacity: 0;
    animation: badgeIn 0.3s ease forwards;
    animation-delay: 0.2s;
    pointer-events: none;
}

@keyframes badgeIn {
    to { opacity: 1; }
}

.visual-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 8px;
}

.module-counter {
  font-family: 'DM Sans', monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.3);
  margin-bottom: 12px;
  text-align: center;
}

.counter-current {
  transition: color 0.3s ease;
}

.progress-dots {
  display: flex;
  gap: 8px;
}

.prog-dot {
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  padding: 0;
}

.prog-dot:hover {
  background: rgba(255, 255, 255, 0.4);
  transform: scale(1.2);
}

.prog-dot.active {
  width: 28px;
  background: var(--dot-color);
  box-shadow: 0 0 8px var(--dot-color);
}

.visual-info {
  text-align: center;
  transition: all 0.3s ease;
}

.info-label {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 4px;
  transition: color 0.3s ease;
}

.info-desc {
  font-size: 12px;
  color: var(--text-dim);
}

.visual-nav {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.nav-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  animation: dotPulse 2s ease-in-out infinite;
  animation-delay: var(--delay, 0s);
}

.nav-dot.active {
  background: var(--dot-color, var(--emerald));
  box-shadow: 0 0 12px var(--dot-color, var(--emerald));
  transform: scale(1.3);
  animation: none;
}

.nav-dot.prev,
.nav-dot.next {
  background: rgba(255, 255, 255, 0.4);
}

@keyframes dotPulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--dot-color, var(--emerald)); }
  50% { box-shadow: 0 0 8px 2px var(--dot-color, var(--emerald)); }
}

@media (max-width: 1200px) {
  .sticky-visual {
    position: relative;
    top: 0;
    margin-bottom: 40px;
    height: auto;
  }
  
  .phone-frame {
    width: 260px;
    height: 520px;
    transform: none;
    margin: 0 auto;
  }
  
  .phone-screen {
    height: 480px;
  }
  
  .phone-mockup:hover .phone-frame {
    transform: none;
  }

  .visual-controls {
    margin-top: 20px;
  }
}

@media (max-width: 768px) {
  .sticky-visual {
    margin-bottom: 60px;
  }

  .phone-frame {
    width: 220px;
    height: 440px;
  }

  .phone-screen {
    height: 400px;
  }

  .total-amount {
    font-size: 42px;
  }
}
</style>
