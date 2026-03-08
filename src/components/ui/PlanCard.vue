<script setup>
/**
 * PlanCard.vue
 * Pricing plan card component.
 */
import { useFadeUp } from '../../composables/useFadeUp'

defineProps({
  tier: String,
  price: String,
  period: String,
  desc: String,
  features: Array,
  featured: Boolean,
  btnText: String,
  btnStyle: String,
  delay: String,
  guarantee: String
})

const { el, isVisible } = useFadeUp()
</script>

<template>
  <div 
    ref="el"
    class="plan fu" 
    :class="[delay, { featured, vis: isVisible }]"
  >
    <div v-if="featured" class="plan-badge">Más Popular</div>
    <div class="plan-tier">{{ tier }}</div>
    <div class="plan-price"><span class="plan-curr">Q</span>{{ price }}</div>
    <div class="plan-mo">{{ period }}</div>
    <div class="plan-desc">{{ desc }}</div>
    
    <ul class="plan-feats">
      <li 
        v-for="(feat, idx) in features" 
        :key="idx"
        :class="{ 'feat-locked': feat.locked, 'feat-star': feat.star }"
      >
        <span v-if="feat.locked" class="ck-lock">✕</span>
        <span v-else class="ck" :class="feat.included ? 'g' : 'x'">
          {{ feat.included ? '✓' : '—' }}
        </span>
        
        {{ feat.text }}

        <span v-if="feat.locked" class="lock-hint">Plan Cosecha</span>
        <span v-if="feat.star" class="star-badge">⭐ Favorito</span>
      </li>
    </ul>

    <a 
      href="#demo" 
      class="plan-btn" 
      :class="btnStyle === 'gold' ? 'plan-btn-gold' : 'plan-btn-outline'"
    >
      {{ btnText }}
    </a>

    <p v-if="guarantee" class="plan-guarantee">
      {{ guarantee }}
    </p>
  </div>
</template>

<style scoped>
.plan {
    border-radius: 20px;
    padding: 32px 26px;
    background: var(--bg-surface);
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: box-shadow 0.2s, opacity 0.65s, transform 0.65s;
    display: flex;
    flex-direction: column;
}

.plan:hover {
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);
}

.plan.featured {
    background: linear-gradient(160deg, #162242, #0f1a38);
    border: 1px solid var(--gold);
    transform: scale(1.04);
    box-shadow: 0 0 60px rgba(201, 147, 58, 0.15), 0 20px 60px rgba(0, 0, 0, 0.35);
    position: relative;
    z-index: 2;
}

/* Fix transform for featured when visibility is applied */
.plan.featured.vis {
    transform: translateY(0) scale(1.04);
}

@media(max-width:900px) {
    .plan.featured {
        transform: none;
    }
    .plan.featured.vis {
        transform: translateY(0);
    }
}

.plan-badge {
    position: absolute;
    top: -14px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    color: #0a0f1e;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.5px;
    padding: 4px 16px;
    border-radius: 20px;
    text-transform: uppercase;
    white-space: nowrap;
}

.plan-tier {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 6px;
}

.plan-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 56px;
    font-weight: 700;
    line-height: 1;
    color: var(--text-white);
}

.plan-curr {
  font-size: 18px;
  vertical-align: super;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  color: rgba(255,255,255,0.6);
  margin-right: 2px;
}

.plan-mo {
    font-size: 13px;
    color: var(--text-dim);
    margin-bottom: 20px;
}

.plan-desc {
    font-size: 13px;
    color: var(--text-mid);
    margin-bottom: 24px;
    line-height: 1.5;
}

.plan-feats {
    list-style: none;
    margin-bottom: 28px;
    flex-grow: 1;
}

.plan-feats li {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 13px;
    color: var(--text-mid);
    padding: 6px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.plan-feats li:last-child {
    border: none;
}

.ck {
    flex-shrink: 0;
    font-weight: 700;
}

.ck.g { color: var(--emerald); }
.ck.x { color: var(--text-dim); }

/* Locked Features */
.feat-locked {
    opacity: 0.5;
}

.ck-lock {
    color: #E05C5C;
    font-size: 11px;
    font-weight: 700;
    flex-shrink: 0;
}

.lock-hint {
    margin-left: auto;
    font-size: 10px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 10px;
    background: rgba(201,147,58,0.1);
    color: var(--gold-light);
    border: 1px solid rgba(201,147,58,0.2);
    white-space: nowrap;
}

/* Star Features */
.feat-star {
    background: rgba(16,185,129,0.05);
    border-radius: 6px;
    padding: 4px 6px !important;
    margin: 2px -6px;
    border-left: 2px solid rgba(16,185,129,0.3);
}

.star-badge {
    margin-left: auto;
    font-size: 9px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 10px;
    background: rgba(16,185,129,0.1);
    color: var(--emerald);
    border: 1px solid rgba(16,185,129,0.2);
    white-space: nowrap;
}

.plan-btn {
    display: block;
    text-align: center;
    padding: 12px;
    border-radius: 10px;
    font-weight: 700;
    font-size: 14px;
    text-decoration: none;
    transition: all 0.2s;
}

.plan-btn-outline {
    border: 1.5px solid rgba(255, 255, 255, 0.15);
    color: var(--text-mid);
}

.plan-btn-outline:hover {
    border-color: var(--gold);
    color: var(--gold-light);
}

.plan-btn-gold {
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    color: #0a0f1e;
    box-shadow: 0 4px 20px var(--gold-glow);
}

.plan-btn-gold:hover {
    box-shadow: 0 8px 32px rgba(201, 147, 58, 0.5);
    transform: translateY(-2px);
}

.plan-guarantee {
    font-size: 11px;
    color: rgba(255,255,255,0.4);
    text-align: center;
    margin-top: 10px;
    letter-spacing: 0.3px;
}
</style>
