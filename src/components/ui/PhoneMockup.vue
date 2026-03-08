<script setup>
/**
 * PhoneMockup.vue
 * Static visual representation of the mobile app with iOS-style notification center.
 */
import { ref } from 'vue'

const dismissed = ref([])

const dismissNotification = (id) => {
  dismissed.value.push(id)
}
</script>

<template>
  <div class="hero-visual">
    <div class="phone">
      <div class="phone-notch"></div>
      <div class="phone-topbar">
        <span class="phone-app-name">✨ Pastorea</span>
        <span class="phone-date">Dom, 2 mar</span>
      </div>

      <div class="p-card">
        <div class="p-card-lbl">Privilegios — Hoy</div>
        <div class="p-card-title">Servicio Dominical</div>
        <div class="avatars">
          <div class="av" style="background:var(--emerald)">C</div>
          <div class="av" style="background:var(--gold)">M</div>
          <div class="av" style="background:var(--blue)">R</div>
          <div class="av" style="background:#9B59B6">A</div>
          <div class="av" style="background:#E05C5C">+3</div>
        </div>
        <div class="sema-row">
          <div class="s-dot" style="background:var(--emerald)"></div>
          <span class="s-txt">6 confirmados</span>
          <div class="s-dot" style="background:var(--warning);margin-left:6px"></div>
          <span class="s-txt">1 pendiente</span>
        </div>
      </div>

      <div class="p-section-lbl">Esta Semana</div>

      <div class="p-event">
        <div class="ev-bar" style="background:var(--emerald)"></div>
        <div>
          <div class="ev-name">Ensayo Alabanza</div>
          <div class="ev-time">Vie 7:00 PM · Salón Principal</div>
        </div>
      </div>
      <div class="p-event">
        <div class="ev-bar" style="background:var(--gold)"></div>
        <div>
          <div class="ev-name">Reunión Damas</div>
          <div class="ev-time">Sáb 10:00 AM · Salón 2</div>
        </div>
      </div>
      <div class="p-event">
        <div class="ev-bar" style="background:#E05C5C"></div>
        <div>
          <div class="ev-name">⚠ 3 miembros inactivos</div>
          <div class="ev-time">Revisión pastoral pendiente</div>
        </div>
      </div>

      <div style="margin-top:11px">
        <span class="p-pill">✓ Informe financiero listo</span>
      </div>
    </div>

    <!-- Notification Stack - iOS Style -->
    <div class="notif-stack">
      
      <!-- Notification 1: CRITICAL -->
      <div 
        v-if="!dismissed.includes(1)"
        class="notif-card notif-card--critical"
        style="animation-delay: 0s;"
      >
        <div class="notif-stripe"></div>
        <div class="notif-content">
          <div class="notif-header">
            <div class="notif-app">
              <span class="notif-icon">⚡</span>
              <span class="notif-app-name">Pastorea</span>
            </div>
            <div class="notif-meta">
              <span class="notif-time">ahora</span>
              <button class="notif-close" @click="dismissNotification(1)">✕</button>
            </div>
          </div>
          <div class="notif-body">
            <div class="notif-title">Visita pastoral urgente</div>
            <div class="notif-message">Ana García lleva 4 domingos sin asistir. Se recomienda contacto hoy.</div>
          </div>
          <div class="notif-action">
            <span>Asignar visita</span>
            <span class="notif-arrow">→</span>
          </div>
        </div>
      </div>

      <!-- Notification 2: WARNING -->
      <div 
        v-if="!dismissed.includes(2)"
        class="notif-card notif-card--warning"
        style="animation-delay: 0.15s; scale: 0.97;"
      >
        <div class="notif-stripe"></div>
        <div class="notif-content">
          <div class="notif-header">
            <div class="notif-app">
              <span class="notif-icon">⚡</span>
              <span class="notif-app-name">Pastorea</span>
            </div>
            <div class="notif-meta">
              <span class="notif-time">hace 8 min</span>
              <button class="notif-close" @click="dismissNotification(2)">✕</button>
            </div>
          </div>
          <div class="notif-body">
            <div class="notif-title">Privilegio sin confirmar</div>
            <div class="notif-message">Carlos R. no ha aceptado Alabanza del domingo. Vence en 2 horas.</div>
          </div>
          <div class="notif-action">
            <span>Buscar reemplazo</span>
            <span class="notif-arrow">→</span>
          </div>
        </div>
      </div>

      <!-- Notification 3: SUCCESS -->
      <div 
        v-if="!dismissed.includes(3)"
        class="notif-card notif-card--success"
        style="animation-delay: 0.3s; scale: 0.94;"
      >
        <div class="notif-stripe"></div>
        <div class="notif-content">
          <div class="notif-header">
            <div class="notif-app">
              <span class="notif-icon">⚡</span>
              <span class="notif-app-name">Pastorea</span>
            </div>
            <div class="notif-meta">
              <span class="notif-time">hace 23 min</span>
              <button class="notif-close" @click="dismissNotification(3)">✕</button>
            </div>
          </div>
          <div class="notif-body">
            <div class="notif-title">Reporte mensual listo</div>
            <div class="notif-message">Ofrendas de febrero: Q18,450. Disponible para la junta directiva.</div>
          </div>
          <div class="notif-action">
            <span>Ver reporte</span>
            <span class="notif-arrow">→</span>
          </div>
        </div>
      </div>

      <!-- Notification 4: INFO -->
      <div 
        v-if="!dismissed.includes(4)"
        class="notif-card notif-card--info"
        style="animation-delay: 0.45s; scale: 0.91;"
      >
        <div class="notif-stripe"></div>
        <div class="notif-content">
          <div class="notif-header">
            <div class="notif-app">
              <span class="notif-icon">⚡</span>
              <span class="notif-app-name">Pastorea</span>
            </div>
            <div class="notif-meta">
              <span class="notif-time">hace 1 hora</span>
              <button class="notif-close" @click="dismissNotification(4)">✕</button>
            </div>
          </div>
          <div class="notif-body">
            <div class="notif-title">Conflicto de calendario resuelto</div>
            <div class="notif-message">Ensayo movido al Salón 2. Ministerio Damas ya fue notificado.</div>
          </div>
          <div class="notif-action">
            <span>Ver calendario</span>
            <span class="notif-arrow">→</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 40px;
    transform-origin: center center;
}

.phone {
    width: 272px;
    height: 548px;
    background: var(--bg-surface);
    border-radius: 36px;
    border: 1.5px solid rgba(201, 147, 58, 0.3);
    padding: 18px 14px;
    box-shadow:
        0 40px 80px rgba(0, 0, 0, 0.6),
        0 0 0 1px rgba(255, 255, 255, 0.04),
        inset 0 1px 0 rgba(255, 255, 255, 0.06);
    position: relative;
    z-index: 2;
    transform: rotate(-3deg);
    animation: phoneFloat 5s ease-in-out infinite;
}

.phone-notch {
    width: 72px;
    height: 18px;
    background: var(--bg-deep);
    border-radius: 9px;
    margin: 0 auto 14px;
}

.phone-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}

.phone-app-name {
    font-size: 11px;
    font-weight: 700;
    color: var(--gold-light);
}

.phone-date {
    font-size: 10px;
    color: var(--text-dim);
}

.p-card {
    background: rgba(201, 147, 58, 0.08);
    border: 1px solid rgba(201, 147, 58, 0.18);
    border-radius: 12px;
    padding: 11px;
    margin-bottom: 9px;
}

.p-card-lbl {
    font-size: 8px;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 5px;
}

.p-card-title {
    font-size: 11px;
    font-weight: 700;
    color: var(--text-white);
    margin-bottom: 8px;
}

.avatars {
    display: flex;
    gap: 3px;
}

.av {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 8px;
    font-weight: 700;
    color: #fff;
}

.sema-row {
    display: flex;
    gap: 5px;
    align-items: center;
    margin-top: 7px;
}

.s-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
}

.s-txt {
    font-size: 8px;
    color: var(--text-dim);
}

.p-section-lbl {
    font-size: 8px;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 6px;
}

.p-event {
    background: rgba(255, 255, 255, 0.04);
    border-radius: 8px;
    padding: 7px 9px;
    display: flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 5px;
}

.ev-bar {
    width: 3px;
    height: 30px;
    border-radius: 2px;
    flex-shrink: 0;
}

.ev-name {
    font-size: 9px;
    font-weight: 600;
    color: var(--text-white);
}

.ev-time {
    font-size: 8px;
    color: var(--text-dim);
}

.p-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: var(--emerald-pale);
    border: 1px solid rgba(16, 185, 129, 0.3);
    border-radius: 20px;
    padding: 3px 8px;
    font-size: 8px;
    color: var(--emerald);
    font-weight: 600;
}

/* Notification Stack - iOS Style */
.notif-stack {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
    transition: gap 0.3s ease;
    z-index: 5;
}

.notif-stack:hover {
    gap: 18px;
}

.notif-card {
    width: 300px;
    background: rgba(26, 37, 64, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 
        0 8px 24px rgba(0, 0, 0, 0.4),
        0 0 0 1px rgba(255, 255, 255, 0.04);
    display: flex;
    overflow: hidden;
    opacity: 0;
    transform: translateY(-40px) scale(0.95);
    animation: slideDown 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
               notifFloat 3s ease-in-out infinite;
    animation-delay: var(--delay, 0s), calc(var(--delay, 0s) + 0.5s);
    transition: transform 0.3s ease, box-shadow 0.3s ease, gap 0.3s ease;
    cursor: pointer;
    position: relative;
}

.notif-card[style*="scale: 0.97"] {
    --delay: 0.15s;
}

.notif-card[style*="scale: 0.94"] {
    --delay: 0.3s;
}

.notif-card[style*="scale: 0.91"] {
    --delay: 0.45s;
}

.notif-card:hover {
    transform: translateY(-4px) scale(1);
    box-shadow: 
        0 12px 32px rgba(0, 0, 0, 0.5),
        0 0 0 1px rgba(255, 255, 255, 0.12);
}

.notif-card:hover .notif-action {
    opacity: 1;
    transform: translateX(0);
}

.notif-card:hover .notif-body {
    padding-right: 50px;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-40px) scale(0.95);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes notifFloat {
    0%, 100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-3px) scale(1);
    }
}

.notif-stripe {
    width: 4px;
    flex-shrink: 0;
}

.notif-card--critical .notif-stripe {
    background: var(--danger);
    animation: pulseStripe 2s ease-in-out infinite;
}

.notif-card--warning .notif-stripe {
    background: var(--warning);
}

.notif-card--success .notif-stripe {
    background: var(--emerald);
}

.notif-card--info .notif-stripe {
    background: var(--blue);
}

@keyframes pulseStripe {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

.notif-content {
    flex: 1;
    padding: 12px 14px;
    min-width: 0;
}

.notif-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.notif-app {
    display: flex;
    align-items: center;
    gap: 6px;
}

.notif-icon {
    font-size: 12px;
    color: var(--gold-light);
}

.notif-app-name {
    font-size: 11px;
    font-weight: 600;
    color: var(--gold-light);
}

.notif-meta {
    display: flex;
    align-items: center;
    gap: 8px;
}

.notif-time {
    font-size: 10px;
    color: var(--text-dim);
}

.notif-close {
    background: none;
    border: none;
    color: var(--text-dim);
    font-size: 10px;
    cursor: pointer;
    padding: 2px 4px;
    border-radius: 4px;
    transition: background 0.2s, color 0.2s;
}

.notif-close:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--text-white);
}

.notif-body {
    transition: padding-right 0.3s ease;
}

.notif-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--text-white);
    margin-bottom: 4px;
    line-height: 1.3;
}

.notif-message {
    font-size: 12px;
    color: var(--text-dim);
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.notif-action {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateX(20px) translateY(-50%);
    background: rgba(201, 147, 58, 0.2);
    border: 1px solid var(--gold);
    color: var(--gold-light);
    font-size: 11px;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    gap: 6px;
    opacity: 0;
    transition: opacity 0.3s ease, transform 0.3s ease;
    white-space: nowrap;
}

.notif-arrow {
    font-size: 12px;
}

/* Float variations */
.notif-card--critical {
    animation-duration: 0.5s, 2.8s;
    animation-delay: 0s, 0.5s;
}

.notif-card--warning {
    animation-duration: 0.5s, 3.2s;
    animation-delay: 0.15s, 0.65s;
}

.notif-card--success {
    animation-duration: 0.5s, 3.5s;
    animation-delay: 0.3s, 0.8s;
}

.notif-card--info {
    animation-duration: 0.5s, 3s;
    animation-delay: 0.45s, 0.95s;
}

@media(max-width:900px) {
    .hero-visual {
        transform: scale(0.85);
        transform-origin: center top;
        margin: 40px auto 0;
        gap: 30px;
        flex-direction: column-reverse;
        align-items: center;
        width: 100%;
        max-width: 320px;
    }
    
    .notif-stack {
        width: 100%;
        gap: 8px;
        align-items: center;
    }
    
    .notif-card {
        width: 100%;
        max-width: 300px;
    }

    .phone {
        margin: 0 auto;
    }
}

@media(max-width:480px) {
    .hero-visual {
        transform: scale(0.75);
    }
}
</style>
