<script setup>
/**
 * TestimonialCard.vue
 * Testimonial card highlighting user experience.
 */
import { useFadeUp } from '../../composables/useFadeUp'

defineProps({
  quote: String,
  name: String,
  church: String,
  initials: String,
  avatarColor: String,
  delay: String
})

const { el, isVisible } = useFadeUp()
</script>

<template>
  <div 
    ref="el"
    class="test-card fu" 
    :class="[delay, { vis: isVisible }]"
  >
    <div class="test-stars">★★★★★</div>
    <p class="test-q">{{ quote }}</p>
    <div class="test-auth">
      <div class="test-av" :style="{ background: avatarColor }">{{ initials }}</div>
      <div>
        <div class="test-name">{{ name }}</div>
        <div class="test-church">{{ church }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.test-card {
    background: var(--bg-surface);
    border-radius: 16px;
    padding: 28px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: all 0.25s, opacity 0.65s, transform 0.65s;
}

.test-card:hover {
    border-color: rgba(201, 147, 58, 0.25);
    box-shadow: 0 8px 32px rgba(201, 147, 58, 0.07);
}

.test-stars {
    color: var(--gold);
    font-size: 13px;
    letter-spacing: 2px;
    margin-bottom: 14px;
}

.test-q {
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.7;
    margin-bottom: 18px;
    font-style: italic;
}

.test-auth {
    display: flex;
    align-items: center;
    gap: 12px;
}

.test-av {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 13px;
    color: #fff;
}

.test-name {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-white);
}

.test-church {
    font-size: 11px;
    color: var(--text-dim);
}
</style>
