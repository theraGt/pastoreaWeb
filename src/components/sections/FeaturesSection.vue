<script setup>
/**
 * FeaturesSection.vue
 * Scroll Sticky layout for functional modules.
 */
import { ref } from 'vue'
import { features } from '../../data/features'
import FeatureScrollItem from '../features/FeatureScrollItem.vue'
import StickyVisual from '../features/StickyVisual.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: headerEl, isVisible: headerVisible } = useFadeUp()

const activeIndex = ref(0)

const handleFeatureVisible = (index) => {
  activeIndex.value = index
}
</script>

<template>
  <section class="features-scroll" id="modules">
    <div class="features-header">
      <div ref="headerEl" class="feat-header fu" :class="{ vis: headerVisible }">
        <SectionLabel text="Funcionalidades" color="green" center />
        <h2 class="sec-title text-center">
          Todo lo que tu iglesia necesita,<br>
          <span class="g-tri">en un solo lugar</span>
        </h2>
      </div>
    </div>

    <div class="scroll-layout">
      <!-- Sticky Visual (left) -->
      <div class="sticky-column">
        <StickyVisual :activeIndex="activeIndex" />
      </div>

      <!-- Scroll Content (right) -->
      <div class="scroll-column">
        <FeatureScrollItem 
          v-for="(feature, idx) in features"
          :key="feature.index"
          :feature="feature"
          :index="idx"
          @visible="handleFeatureVisible"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.features-scroll {
  padding: 100px 0;
  background: var(--bg-primary);
}

.features-header {
  padding: 0 64px;
  margin-bottom: 48px;
}

.feat-header {
  text-align: center;
  max-width: 580px;
  margin: 0 auto 0;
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

.scroll-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  padding: 0 64px;
  max-width: 1400px;
  margin: 0 auto;
}

.sticky-column {
  position: relative;
  z-index: 10;
}

.scroll-column {
  position: relative;
  z-index: 1;
}

.fu {
  opacity: 0;
  transform: translateY(20px);
}

.fu.vis {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

@media (max-width: 1200px) {
  .scroll-layout {
    grid-template-columns: 1fr;
    padding: 0 40px;
  }
}

@media (max-width: 768px) {
  .features-scroll {
    padding: 60px 0;
  }
  
  .features-header {
    padding: 0 24px;
    margin-bottom: 32px;
  }
  
  .scroll-layout {
    padding: 0 24px;
  }
}
</style>
