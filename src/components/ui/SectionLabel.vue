<script setup>
/**
 * SectionLabel.vue
 * Reusable component for section titles/labels.
 */
defineProps({
  text: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'gold',
    validator: (value) => ['gold', 'green', 'blue'].includes(value)
  },
  center: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <p class="sec-label" :class="[color, { center }]">
    {{ text }}
  </p>
</template>

<style scoped>
.sec-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.sec-label.gold { color: var(--gold); }
.sec-label.green { color: var(--emerald); }
.sec-label.blue { color: var(--blue); }

.sec-label.center {
  text-align: center;
}
</style>
