<script setup>
/**
 * ImplSection.vue
 * Step-by-step implementation plan for the church.
 */
import { steps } from '../../data/implementation'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: headerEl, isVisible: headerVisible } = useFadeUp()
</script>

<template>
  <section class="impl" id="implementacion">
    <div class="impl-inner">
      <div ref="headerEl" class="impl-header fu" :class="{ vis: headerVisible }">
        <SectionLabel text="Plan de Implementación" color="gold" center />
        <h2 class="sec-title text-center">
          Un mes para<br><span class="g-green">transformar tu iglesia</span>
        </h2>
      </div>

      <div class="impl-support-line">
        <div class="support-divider"></div>
        <p class="support-text">
          No estás solo en esto. Nuestro equipo te acompaña 
          paso a paso hasta que tu iglesia funcione en automático.
        </p>
      </div>

      <div class="impl-steps">
        <div 
          v-for="(step, idx) in steps" 
          :key="idx"
          v-fade-up
          class="step-card fu"
          :class="[step.class, `fu-d${idx}`]"
        >
          <div v-if="idx < steps.length - 1" class="step-connector"></div>
          
          <div v-if="step.class === 's4'" class="step-crown">🏆</div>
          <div v-if="step.class === 's4'" class="victory-badge">🎯 Meta alcanzada</div>
          
          <div class="step-num">{{ step.num }}</div>
          <div class="step-week">{{ step.week }}</div>
          <div class="step-time-est">
            <span>⏱</span> {{ step.time }}
          </div>
          <div class="step-name">{{ step.name }}</div>
          <p class="step-desc">{{ step.desc }}</p>
          
          <div class="step-result">
            <span class="result-icon">✓</span>
            {{ step.result }}
          </div>
        </div>
      </div>

      <div class="impl-cta-close">
        <p class="impl-cta-text">
          ¿Listo para empezar? 
          <strong>Tu primera semana es completamente gratis.</strong>
        </p>
        <a href="#demo" class="btn-gold impl-cta-btn">
          → Agenda tu onboarding gratuito
        </a>
        <p class="impl-cta-fine">
          Sin contrato · Sin tarjeta de crédito · Soporte incluido desde el día 1
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
    directives: {
        'fade-up': {
            mounted(el) {
                const obs = new IntersectionObserver(entries => {
                    if (entries[0].isIntersecting) {
                        el.classList.add('vis');
                        obs.unobserve(el);
                    }
                }, { threshold: 0.1 });
                obs.observe(el);
            }
        }
    }
}
</script>

<style scoped>
.impl {
    padding: 100px 64px;
    background: var(--bg-surface);
}

.impl-inner {
    max-width: 1100px;
    margin: 0 auto;
}

.impl-header {
    text-align: center;
    margin-bottom: 20px;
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

/* Support Line */
.impl-support-line {
    text-align: center;
    max-width: 520px;
    margin: 0 auto 56px;
}

.support-divider {
    width: 40px;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), var(--emerald));
    border-radius: 1px;
    margin: 20px auto 20px;
}

.support-text {
    font-size: 15px;
    color: var(--text-mid);
    line-height: 1.7;
    font-style: italic;
}

/* Steps Grid */
.impl-steps {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.step-card {
    background: var(--bg-primary);
    border-radius: 16px;
    padding: 28px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    position: relative;
    transition: all 0.25s, opacity 0.65s, transform 0.65s;
}

.step-card:hover {
    transform: translateY(-4px);
}

/* Step Number */
.step-num {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 800;
    margin-bottom: 16px;
}

.step-card.s1 .step-num {
    background: var(--gold-pale);
    color: var(--gold-light);
    border: 1px solid rgba(201, 147, 58, 0.3);
}
.step-card.s2 .step-num {
    background: var(--emerald-pale);
    color: var(--emerald);
    border: 1px solid rgba(16, 185, 129, 0.3);
}
.step-card.s3 .step-num {
    background: var(--blue-pale);
    color: var(--blue);
    border: 1px solid rgba(59, 130, 246, 0.3);
}
.step-card.s4 .step-num {
    background: linear-gradient(135deg, var(--gold), #fbbf24);
    color: #0a0f1e;
    border: 1px solid rgba(201, 147, 58, 0.4);
    box-shadow: 0 0 20px rgba(201, 147, 58, 0.4);
}

/* Step Week */
.step-week {
    font-size: 12px;
    font-weight: 700;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 4px;
}

/* Time Estimate */
.step-time-est {
    font-size: 11px;
    color: var(--text-dim);
    margin: 4px 0 12px;
    display: flex;
    align-items: center;
    gap: 5px;
    opacity: 0.7;
}

/* Step Name */
.step-name {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-white);
    margin-bottom: 10px;
}

.step-card.s1 .step-name { color: var(--gold-light); }
.step-card.s2 .step-name { color: var(--emerald); }
.step-card.s3 .step-name { color: var(--blue); }
.step-card.s4 .step-name { color: var(--gold-light); }

/* Step Description */
.step-desc {
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.6;
}

/* Step Result Chip */
.step-result {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid rgba(16, 185, 129, 0.15);
    font-size: 12px;
    font-weight: 600;
    color: var(--emerald);
}

.result-icon {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(16, 185, 129, 0.3);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    flex-shrink: 0;
}

/* Connector Line */
.step-connector {
    position: absolute;
    top: 38px;
    right: -10px;
    width: 20px;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), var(--emerald));
    opacity: 0.6;
    display: none;
}

/* Special Card S4 - Victory */
.step-card.s4 {
    border-color: rgba(201, 147, 58, 0.35);
    box-shadow: 
        0 0 32px rgba(201, 147, 58, 0.12),
        0 8px 24px rgba(0, 0, 0, 0.2);
    background: linear-gradient(
        160deg,
        rgba(201, 147, 58, 0.06),
        var(--bg-primary)
    );
}

.step-crown {
    font-size: 14px;
    margin-bottom: 6px;
    text-align: center;
}

.victory-badge {
    position: absolute;
    top: 16px;
    right: 16px;
    font-size: 10px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    background: rgba(201, 147, 58, 0.12);
    border: 1px solid rgba(201, 147, 58, 0.25);
    color: var(--gold-light);
    letter-spacing: 0.5px;
}

/* CTA Close */
.impl-cta-close {
    text-align: center;
    margin-top: 64px;
    padding-top: 48px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.impl-cta-text {
    font-size: 18px;
    color: var(--text-mid);
    margin-bottom: 24px;
}

.impl-cta-text strong {
    color: var(--text-white);
    font-weight: 700;
}

.btn-gold {
    display: inline-block;
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    color: #0a0f1e;
    font-weight: 700;
    padding: 14px 36px;
    border-radius: 8px;
    text-decoration: none;
    font-size: 16px;
    box-shadow: 0 4px 20px rgba(201, 147, 58, 0.3);
    transition: all 0.2s ease;
}

.btn-gold:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 28px rgba(201, 147, 58, 0.45);
}

.impl-cta-fine {
    font-size: 12px;
    color: var(--text-dim);
    margin-top: 16px;
    letter-spacing: 0.3px;
}

@media(min-width:769px) {
    .step-connector {
        display: block;
    }
}

@media(max-width:900px) {
    .impl {
        padding: 60px 24px;
    }
    .impl-steps {
        grid-template-columns: 1fr 1fr;
    }
    .impl-cta-close {
        margin-top: 48px;
    }
}
</style>
