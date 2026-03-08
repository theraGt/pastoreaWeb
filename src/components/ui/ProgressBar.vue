<script setup>
/**
 * ProgressBar.vue
 * Animated progress bar for the dashboard.
 */
import { ref, onMounted } from 'vue'

const props = defineProps({
  name: String,
  pct: Number,
  color: String,
  textColor: String
})

const currentWidth = ref(0)
const barRef = ref(null)

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Animate to full percentage
        currentWidth.value = props.pct
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  if (barRef.value) {
    observer.observe(barRef.value)
  }
})
</script>

<template>
  <div ref="barRef" class="prog-row">
    <div class="prog-head">
      <span class="prog-name">{{ name }}</span>
      <span class="prog-pct" :style="{ color: textColor }">{{ pct }}%</span>
    </div>
    <div class="prog-bar-wrap">
      <div 
        class="prog-bar" 
        :style="{ 
          width: currentWidth + '%', 
          background: color 
        }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.prog-row {
    margin-bottom: 18px;
}

.prog-row:last-child {
    margin-bottom: 0;
}

.prog-head {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
}

.prog-name {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-white);
}

.prog-pct {
    font-size: 12px;
    font-weight: 700;
}

.prog-bar-wrap {
    height: 6px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 3px;
    overflow: hidden;
}

.prog-bar {
    height: 100%;
    border-radius: 3px;
    transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
