<script setup>
/**
 * ModuleCard.vue
 * Component for feature modules with icons and tags.
 */
import { useFadeUp } from '../../composables/useFadeUp'

defineProps({
  icon: String,
  title: String,
  text: String,
  tags: Array,
  color: {
    type: String,
    default: 'gold'
  },
  delay: String
})

const { el, isVisible } = useFadeUp()
</script>

<template>
  <div 
    ref="el"
    class="mod-card fu" 
    :class="[`m-${color}`, delay, { vis: isVisible }]"
  >
    <div class="mod-icon">{{ icon }}</div>
    <h3 class="mod-title">{{ title }}</h3>
    <p class="mod-text">{{ text }}</p>
    <div class="tag-row">
      <span 
        v-for="tag in tags" 
        :key="tag" 
        class="tag" 
        :class="`tag-${color}`"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.mod-card {
    border-radius: 20px;
    padding: 32px;
    background: var(--bg-surface);
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: all 0.3s, opacity 0.65s, transform 0.65s;
    position: relative;
    overflow: hidden;
}

.mod-card::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.3s;
    border-radius: 20px;
}

.mod-card.m-gold::after { background: linear-gradient(135deg, rgba(201, 147, 58, 0.08), transparent); }
.mod-card.m-green::after { background: linear-gradient(135deg, rgba(16, 185, 129, 0.08), transparent); }
.mod-card.m-blue::after { background: linear-gradient(135deg, rgba(59, 130, 246, 0.08), transparent); }

.mod-card:hover::after { opacity: 1; }

.mod-card.m-gold:hover {
    border-color: rgba(201, 147, 58, 0.35);
    box-shadow: 0 0 40px rgba(201, 147, 58, 0.1);
}
.mod-card.m-green:hover {
    border-color: rgba(16, 185, 129, 0.35);
    box-shadow: 0 0 40px rgba(16, 185, 129, 0.1);
}
.mod-card.m-blue:hover {
    border-color: rgba(59, 130, 246, 0.35);
    box-shadow: 0 0 40px rgba(59, 130, 246, 0.1);
}

.mod-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    margin-bottom: 18px;
    position: relative;
    z-index: 1;
}

.mod-card.m-gold .mod-icon { background: var(--gold-pale); border: 1px solid rgba(201, 147, 58, 0.25); }
.mod-card.m-green .mod-icon { background: var(--emerald-pale); border: 1px solid rgba(16, 185, 129, 0.25); }
.mod-card.m-blue .mod-icon { background: var(--blue-pale); border: 1px solid rgba(59, 130, 246, 0.25); }

.mod-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--text-white);
    margin-bottom: 8px;
    position: relative;
    z-index: 1;
}

.mod-text {
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.6;
    margin-bottom: 16px;
    position: relative;
    z-index: 1;
}

.tag-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    position: relative;
    z-index: 1;
}

.tag {
    font-size: 10px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 20px;
}

.tag-gold {
    background: var(--gold-pale);
    color: var(--gold-light);
    border: 1px solid rgba(201, 147, 58, 0.2);
}
.tag-green {
    background: var(--emerald-pale);
    color: var(--emerald);
    border: 1px solid rgba(16, 185, 129, 0.2);
}
.tag-blue {
    background: var(--blue-pale);
    color: var(--blue);
    border: 1px solid rgba(59, 130, 246, 0.2);
}
</style>
