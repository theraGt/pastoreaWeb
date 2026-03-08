<script setup>
/**
 * FeatureScrollItem.vue
 * Individual feature item for the scroll section.
 */
import { ref, onMounted } from 'vue'

const props = defineProps({
  feature: Object,
  index: Number
})

const emit = defineEmits(['visible'])

const el = ref(null)
const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isVisible.value = entry.isIntersecting
      if (entry.isIntersecting) {
        emit('visible', props.index)
      }
    })
  }, { 
    threshold: 0.5,
    // Add margin to trigger a bit earlier/later if needed
    rootMargin: "-10% 0% -10% 0%" 
  })

  if (el.value) {
    observer.observe(el.value)
  }
})

const colorMap = {
  gold: '#C9933A',
  green: '#10b981',
  blue: '#3b82f6'
}
</script>

<template>
  <div 
    ref="el"
    class="feature-scroll-item"
    :class="{ 'is-visible': isVisible }"
    :style="{ '--feature-color': colorMap[feature.tagColor] }"
  >
    <div class="feature-content">
      <div class="feature-accent"></div>
      <p class="feature-label" :class="`label-${feature.tagColor}`">
        {{ feature.label }}
      </p>
      <h3 class="feature-title" v-html="feature.title.replace('\n', '<br>')"></h3>
      <p class="feature-text">{{ feature.text }}</p>
      <div class="feature-tags">
        <span v-for="(tag, idx) in feature.tags" :key="idx" class="feature-tag">
          {{ tag }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.feature-scroll-item {
  min-height: 80vh;
  display: flex;
  align-items: center;
  padding: 60px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  opacity: 0;
  transform: translateX(30px);
  transition: opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
              transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.feature-scroll-item:last-child {
  border-bottom: none;
}

.feature-scroll-item.is-visible {
  opacity: 1;
  transform: translateX(0);
}

.feature-content {
  max-width: 480px;
  position: relative;
  padding-left: 20px;
}

.feature-accent {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--feature-color, var(--gold));
  border-radius: 2px;
  opacity: 0;
  transform: scaleY(0);
  transition: opacity 0.4s ease, transform 0.4s ease;
  transform-origin: top;
}

.feature-scroll-item.is-visible .feature-accent {
  opacity: 0.6;
  transform: scaleY(1);
  transition-delay: 0.2s;
}

.feature-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 14px;
  transition: color 0.3s ease;
}

.label-gold { color: var(--gold); }
.label-green { color: var(--emerald); }
.label-blue { color: var(--blue); }

.feature-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 700;
  line-height: 1.15;
  color: var(--text-white);
  margin-bottom: 18px;
  white-space: pre-line;
}

.feature-text {
  font-size: 15px;
  color: var(--text-mid);
  line-height: 1.7;
  margin-bottom: 24px;
  transition: color 0.3s ease;
}

.feature-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feature-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-mid);
  transition: all 0.3s ease;
}

.feature-scroll-item.is-visible .feature-tag {
  animation: tagFadeIn 0.4s ease forwards;
  opacity: 0;
}

.feature-scroll-item.is-visible .feature-tag:nth-child(1) { animation-delay: 0.3s; }
.feature-scroll-item.is-visible .feature-tag:nth-child(2) { animation-delay: 0.4s; }
.feature-scroll-item.is-visible .feature-tag:nth-child(3) { animation-delay: 0.5s; }

@keyframes tagFadeIn {
  to {
    opacity: 1;
  }
}

@media (max-width: 1024px) {
  .feature-scroll-item {
    min-height: 60vh;
    padding: 40px 0;
  }
}

@media (max-width: 768px) {
  .feature-scroll-item {
    min-height: auto;
    padding: 48px 0;
  }
  
  .feature-content {
    max-width: 100%;
  }
}
</style>
