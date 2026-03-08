<script setup>
/**
 * PricingSection.vue
 * Comparison of the 3 available price plans.
 */
import { ref } from 'vue'
import { plans } from '../../data/plans'
import PlanCard from '../ui/PlanCard.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: headerEl, isVisible: headerVisible } = useFadeUp()

// FAQ Accordion State
const activeFaq = ref(null)
const faqs = [
  {
    q: '🔒 ¿Mis datos están seguros?',
    a: 'Sí. Toda la información está encriptada y respaldada diariamente en servidores seguros. Tus datos de membresía y finanzas nunca son compartidos con terceros.'
  },
  {
    q: '📈 ¿Qué pasa si mi iglesia crece?',
    a: 'Cambiar de plan toma menos de 2 minutos desde tu panel de administración. Sin perder datos, sin reinstalar nada. Pastorea crece contigo.'
  },
  {
    q: '📶 ¿Funciona sin internet en el templo?',
    a: 'Sí. Puedes registrar asistencia y ofrendas sin conexión. Todo se sincroniza automáticamente cuando vuelves a conectarte.'
  }
]

const toggleFaq = (idx) => {
  activeFaq.value = activeFaq.value === idx ? null : idx
}
</script>

<template>
  <section class="pricing">
    <div ref="headerEl" class="pricing-header fu" :class="{ vis: headerVisible }">
      <SectionLabel text="Planes" color="gold" center />
      <h2 class="sec-title text-center">
        Un plan para cada<br>tamaño de iglesia
      </h2>
    </div>

    <div class="plans">
      <PlanCard v-for="(plan, idx) in plans" :key="idx" v-bind="plan" />
    </div>

    <!-- Trust Signals -->
    <div class="trust-signals">
      <div class="trust-item">
        <div class="trust-icon">🔓</div>
        <div class="trust-content">
          <div class="trust-title">Sin contratos forzosos</div>
          <div class="trust-desc">
            Cancela cuando quieras, sin penalizaciones.
            Tu iglesia manda.
          </div>
        </div>
      </div>

      <div class="trust-item">
        <div class="trust-icon">🇬🇹</div>
        <div class="trust-content">
          <div class="trust-title">Soporte en español</div>
          <div class="trust-desc">
            Equipo guatemalteco disponible por WhatsApp.
            Sin tecnicismos.
          </div>
        </div>
      </div>

      <div class="trust-item">
        <div class="trust-icon">🏦</div>
        <div class="trust-content">
          <div class="trust-title">Pagos locales aceptados</div>
          <div class="trust-desc">
            Transferencia bancaria: Banrural, BI,
            G&T Continental y más.
          </div>
        </div>
      </div>
    </div>

    <!-- FAQ -->
    <div class="pricing-faq">
      <h3 class="faq-title">Preguntas frecuentes</h3>
      <div class="faq-accordion">
        <div v-for="(faq, idx) in faqs" :key="idx" class="faq-item" :class="{ active: activeFaq === idx }">
          <button class="faq-q" @click="toggleFaq(idx)">
            <span>{{ faq.q }}</span>
            <span class="faq-icon">{{ activeFaq === idx ? '−' : '+' }}</span>
          </button>
          <div class="faq-a-wrapper" :style="{ maxHeight: activeFaq === idx ? '200px' : '0' }">
            <div class="faq-a">
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pricing {
  padding: 100px 64px;
  background: var(--bg-deep);
}

.pricing-header {
  text-align: center;
  max-width: 560px;
  margin: 0 auto 56px;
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

.plans {
  max-width: 960px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  align-items: start;
}

/* Trust Signals */
.trust-signals {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 960px;
  margin: 48px auto 0;
  padding: 32px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}

.trust-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.trust-icon {
  font-size: 24px;
  flex-shrink: 0;
  margin-top: 2px;
}

.trust-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-white);
  margin-bottom: 4px;
}

.trust-desc {
  font-size: 13px;
  color: var(--text-mid);
  line-height: 1.5;
}

/* FAQ Section */
.pricing-faq {
  max-width: 720px;
  margin: 64px auto 0;
  padding-top: 48px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.faq-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 32px;
  font-weight: 700;
  color: var(--text-white);
  text-align: center;
  margin-bottom: 32px;
}

.faq-accordion {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-item {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-item.active {
  border-color: rgba(201, 147, 58, 0.3);
  background: rgba(201, 147, 58, 0.03);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
}

.faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: none;
  border: none;
  color: var(--text-white);
  font-size: 15px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  transition: color 0.2s;
}

.faq-icon {
  font-size: 18px;
  color: var(--text-dim);
  transition: transform 0.3s ease;
}

.faq-item.active .faq-icon {
  color: var(--gold);
  transform: rotate(180deg);
}

.faq-a-wrapper {
  overflow: hidden;
  transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-a {
  padding: 0 24px 20px;
  font-size: 14px;
  color: var(--text-mid);
  line-height: 1.6;
}

@media(max-width:900px) {
  .pricing {
    padding: 60px 24px;
  }

  .plans {
    grid-template-columns: 1fr;
  }

  .trust-signals {
    grid-template-columns: 1fr;
    padding: 24px;
  }
}
</style>
