<script setup>
/**
 * SemaforoVisual.vue
 * Compact attendance semaphore widget for the phone mockup.
 * The overlay badge from StickyVisual handles the status indicator,
 * so this component does NOT include its own badge.
 */
import { ref, onMounted, onUnmounted } from 'vue'

const members = ref([
  { name: 'Ana García', status: 'danger', streak: 4, initials: 'AG' },
  { name: 'Carlos R.', status: 'warning', streak: 2, initials: 'CR' },
  { name: 'María López', status: 'success', streak: 0, initials: 'ML' },
  { name: 'Roberto S.', status: 'success', streak: 0, initials: 'RS' },
])

const showPulse = ref(true)
let interval = null

onMounted(() => {
  interval = setInterval(() => {
    showPulse.value = false
    setTimeout(() => {
      showPulse.value = true
    }, 100)
  }, 3000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>

<template>
  <div class="sema-visual">
    <!-- Header sin badge (el badge viene del overlay del teléfono) -->
    <div class="sv-head">
      <span class="sv-title">Semáforo Pastoral</span>
      <span class="sv-count">4 miembros</span>
    </div>

    <!-- Member list -->
    <div class="member-list">
      <div v-for="(member, idx) in members" :key="idx" class="member-row">
        <div class="member-avatar" :class="`avatar-${member.status}`">
          {{ member.initials }}
        </div>
        <div class="member-info">
          <span class="member-name">{{ member.name }}</span>
          <span class="member-streak" :class="`streak-${member.status}`">
            {{ member.streak > 0 ? `${member.streak} dom. ausente` : 'Asistiendo' }}
          </span>
        </div>
        <div class="member-dot" :class="`dot-${member.status}`"></div>
      </div>
    </div>

    <!-- Alert -->
    <div class="alert-box" :class="{ 'alert-pulse': showPulse }">
      <span class="alert-icon">🔔</span>
      <div class="alert-content">
        <span class="alert-name">Ana García</span>
        <span class="alert-msg">4 dom. sin asistir — visita sugerida</span>
      </div>
      <span class="alert-cta">→</span>
    </div>
  </div>
</template>

<style scoped>
.sema-visual {
  width: 100%;
  max-width: 100%;
  color: #f1f5f9;
}

/* ── Header ─────────────────────────── */
.sv-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.sv-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-white);
}

.sv-count {
  font-size: 10px;
  color: var(--text-dim);
  font-weight: 500;
}

/* ── Member List ────────────────────── */
.member-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
}

.member-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  transition: background 0.2s ease;
}

.member-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.avatar-success { background: var(--emerald); }
.avatar-warning { background: var(--warning); }
.avatar-danger { background: var(--danger); }

.member-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.member-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-white);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.member-streak {
  font-size: 10px;
}

.streak-success { color: var(--emerald); }
.streak-warning { color: var(--warning); }
.streak-danger { color: var(--danger); }

.member-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dot-success { background: var(--emerald); }
.dot-warning { background: var(--warning); }
.dot-danger { background: var(--danger); }

/* ── Alert Box ──────────────────────── */
.alert-box {
  padding: 10px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(224, 92, 92, 0.08);
  border: 1px solid rgba(224, 92, 92, 0.2);
  transition: all 0.3s ease;
}

.alert-pulse {
  animation: alertPulse 3s ease-in-out infinite;
}

@keyframes alertPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(224, 92, 92, 0); }
  50% { box-shadow: 0 0 12px 1px rgba(224, 92, 92, 0.25); }
}

.alert-icon {
  font-size: 14px;
  flex-shrink: 0;
}

.alert-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.alert-name {
  font-size: 11px;
  font-weight: 700;
  color: #fff;
}

.alert-msg {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.alert-cta {
  font-size: 14px;
  color: var(--danger);
  font-weight: 700;
  flex-shrink: 0;
  cursor: pointer;
}
</style>
