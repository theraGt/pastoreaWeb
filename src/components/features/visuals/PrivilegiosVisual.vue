<script setup>
/**
 * PrivilegiosVisual.vue
 * Visual component showing a privilege push notification and confirmation list.
 */
import { ref } from 'vue'

const pendingPulse = ref(true)

setInterval(() => {
  pendingPulse.value = false
  setTimeout(() => {
    pendingPulse.value = true
  }, 100)
}, 2000)

const members = [
  { name: 'Carlos R.', status: 'confirmed', role: 'Líder de Alabanza' },
  { name: 'María L.', status: 'pending', role: 'Ujier' },
  { name: 'Roberto S.', status: 'confirmed', role: 'Técnico de sonido' },
]
</script>

<template>
  <div class="privilegios-visual">
    <!-- Push Notification -->
    <div class="push-notif">
      <div class="push-stripe"></div>
      <div class="push-content">
        <div class="push-header">
          <div class="push-app">
            <span class="push-icon">⚡</span>
            <span class="push-app-name">Pastorea</span>
          </div>
          <span class="push-time">hace 2 min</span>
        </div>
        <div class="push-body">
          <div class="push-label">Tu privilegio del domingo</div>
          <div class="push-role">🎵 Líder de Alabanza</div>
          <div class="push-detail">Dom 9:00 AM · Servicio Principal</div>
        </div>
        <div class="push-actions">
          <button class="btn-accept">✓ Aceptar</button>
          <button class="btn-reject">✗ Rechazar</button>
        </div>
      </div>
    </div>

    <!-- Members List -->
    <div class="members-list">
      <div class="list-header">Confirmaciones del domingo</div>
      <div v-for="(member, idx) in members" :key="idx" class="member-item">
        <div class="member-status-icon">
          <span v-if="member.status === 'confirmed'" class="status-confirmed">🟢</span>
          <span v-else class="status-pending" :class="{ 'pulse': pendingPulse }">🟡</span>
        </div>
        <div class="member-info">
          <span class="member-name">{{ member.name }}</span>
          <span class="member-role">{{ member.role }}</span>
        </div>
        <span class="member-badge" :class="member.status">
          {{ member.status === 'confirmed' ? 'Confirmado' : 'Pendiente' }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.privilegios-visual {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 100%;
}

.push-notif {
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
}

.push-stripe {
  width: 5px;
  background: var(--gold);
  flex-shrink: 0;
}

.push-content {
  flex: 1;
  padding: 16px;
}

.push-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.push-app {
  display: flex;
  align-items: center;
  gap: 6px;
}

.push-icon {
  font-size: 12px;
  color: var(--gold-light);
}

.push-app-name {
  font-size: 11px;
  font-weight: 600;
  color: var(--gold-light);
}

.push-time {
  font-size: 10px;
  color: var(--text-dim);
}

.push-body {
  margin-bottom: 14px;
}

.push-label {
  font-size: 10px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.push-role {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-white);
  margin-bottom: 4px;
}

.push-detail {
  font-size: 12px;
  color: var(--text-mid);
}

.push-actions {
  display: flex;
  gap: 10px;
}

.btn-accept, .btn-reject {
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-accept {
  background: rgba(16, 185, 129, 0.15);
  color: var(--emerald);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.btn-accept:hover {
  background: rgba(16, 185, 129, 0.25);
}

.btn-reject {
  background: rgba(224, 92, 92, 0.1);
  color: var(--danger);
  border: 1px solid rgba(224, 92, 92, 0.2);
}

.btn-reject:hover {
  background: rgba(224, 92, 92, 0.2);
}

/* Members List */
.members-list {
  background: var(--bg-surface);
  border: 1px solid rgba(201, 147, 58, 0.15);
  border-radius: 16px;
  padding: 16px;
}

.list-header {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
}

.member-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.02);
}

.member-status-icon {
  font-size: 14px;
}

.status-pending.pulse {
  animation: pendingPulse 2s ease-in-out infinite;
}

@keyframes pendingPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.member-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.member-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-white);
}

.member-role {
  font-size: 11px;
  color: var(--text-dim);
}

.member-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 12px;
  text-transform: uppercase;
}

@media (max-width: 768px) {
  .push-content {
    padding: 12px;
  }
  .push-role {
    font-size: 13px;
  }
  .push-detail {
    font-size: 11px;
  }
  .btn-accept, .btn-reject {
    padding: 8px;
    font-size: 11px;
  }
  .members-list {
    padding: 12px;
  }
  .member-item {
    padding: 8px;
    gap: 8px;
  }
  .member-name {
    font-size: 12px;
  }
}
</style>
