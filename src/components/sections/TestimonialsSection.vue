<script setup>
/**
 * TestimonialsSection.vue
 * Grid of social proof from different pastors and churches.
 */
import { testimonials } from '../../data/testimonials'
import TestimonialCard from '../ui/TestimonialCard.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: headerEl, isVisible: headerVisible } = useFadeUp()
</script>

<template>
  <section class="testimonials">
    <div ref="headerEl" class="test-header fu" :class="{ vis: headerVisible }">
      <SectionLabel text="Testimonios" color="gold" center />
      <h2 class="sec-title text-center">
        Pastores que ya<br>recuperaron su tiempo
      </h2>
    </div>

    <div class="test-grid">
      <TestimonialCard 
        v-for="(test, idx) in testimonials" 
        :key="idx" 
        v-bind="test" 
      />
    </div>
  </section>
</template>

<style scoped>
.testimonials {
    padding: 100px 64px;
    background: var(--bg-primary);
}

.test-header {
    text-align: center;
    margin-bottom: 56px;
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

.test-grid {
    max-width: 1000px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

@media(max-width:900px) {
    .testimonials {
        padding: 60px 24px;
    }
    .test-grid {
        grid-template-columns: 1fr;
    }
}
</style>
