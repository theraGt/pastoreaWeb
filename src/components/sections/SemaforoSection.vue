<script setup>
/**
 * SemaforoSection.vue
 * Dedicated section for the 'Semáforo Pastoral' feature.
 */
import { members } from '../../data/members'
import MemberRow from '../ui/MemberRow.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { useFadeUp } from '../../composables/useFadeUp'

const { el: visualEl, isVisible: visualVisible } = useFadeUp()
</script>

<template>
  <section class="sema-section">
    <div class="sema-inner">
      <div class="sema-text">
        <SectionLabel text="El Semáforo Pastoral" color="gold" />
        <h2 class="sec-title">"Que ninguna oveja<br>se quede atrás"</h2>
        <p class="sec-sub">
          Pastorea monitorea la asistencia de cada miembro y te alerta cuando alguien comienza a alejarse.
          Actúa antes de perder a un hermano.
        </p>
        <a href="#demo" class="btn-gold">Ver demo en vivo →</a>
      </div>

      <div ref="visualEl" class="sema-visual fu" :class="{ vis: visualVisible }">
        <div class="sv-head">
          <span class="sv-title">Salud de la Membresía</span>
          <span class="sv-badge">● En vivo</span>
        </div>

        <MemberRow 
          v-for="(member, idx) in members" 
          :key="idx" 
          v-bind="member" 
        />

        <div class="alert-box">
          <span class="alert-icon">🔔</span>
          <span class="alert-txt">
            <strong style="color:#fff">Ana García</strong> lleva 4 domingos sin asistir.
            Se recomienda visita pastoral.
          </span>
          <span class="alert-cta">Contactar →</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sema-section {
    padding: 100px 64px;
    background: var(--bg-deep);
}

.sema-inner {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 72px;
    align-items: center;
}

.sec-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(34px, 4vw, 52px);
    font-weight: 700;
    line-height: 1.1;
    color: var(--text-white);
    margin-bottom: 18px;
}

.sec-sub {
    font-size: 16px;
    color: var(--text-mid);
    line-height: 1.7;
    margin-bottom: 32px;
}

.sema-visual {
    background: var(--bg-surface);
    border: 1px solid rgba(59, 130, 246, 0.15);
    border-radius: 20px;
    padding: 28px;
    box-shadow: 0 0 48px rgba(16, 185, 129, 0.05);
}

.sv-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.sv-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--text-white);
}

.sv-badge {
    font-size: 10px;
    padding: 3px 10px;
    border-radius: 20px;
    background: var(--emerald-pale);
    color: var(--emerald);
    border: 1px solid rgba(16, 185, 129, 0.3);
}

.alert-box {
    margin-top: 14px;
    padding: 12px 14px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(224, 92, 92, 0.1);
    border: 1px solid rgba(224, 92, 92, 0.25);
}

.alert-icon {
    font-size: 15px;
}

.alert-txt {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.75);
}

.alert-cta {
    margin-left: auto;
    font-size: 10px;
    color: #E05C5C;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
}

@media(max-width:900px) {
    .sema-section {
        padding: 60px 24px;
    }
    .sema-inner {
        grid-template-columns: 1fr;
        gap: 40px;
        text-align: center;
    }
    .sema-text {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
}
</style>
