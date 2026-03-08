<script setup>
/**
 * EscuelaVisual.vue
 * Visual component showing a children's ministry registration card.
 */
const attendance = [true, true, true, false]
const attendancePercent = 75
</script>

<template>
  <div class="escuela-visual">
    <div class="child-card">
      <div class="card-header">
        <div class="child-avatar">👦</div>
        <div class="child-info">
          <span class="child-name">Santiago Morales</span>
          <span class="child-age">8 años · Grupo Primarios</span>
        </div>
      </div>

      <div class="card-section">
        <div class="section-title">Tutor</div>
        <div class="tutor-info">
          <span class="tutor-name">José Morales</span>
          <span class="tutor-phone">📞 +502 5555-1234</span>
        </div>
      </div>

      <div class="card-section">
        <div class="section-title">Asistencia (últimas 4 semanas)</div>
        <div class="attendance-row">
          <span 
            v-for="(present, idx) in attendance" 
            :key="idx" 
            class="attendance-mark"
            :class="present ? 'present' : 'absent'"
          >
            {{ present ? '✓' : '✗' }}
          </span>
        </div>
        <div class="attendance-stats">
          <span class="avg-label">Promedio:</span>
          <span class="avg-value">{{ attendancePercent }}%</span>
        </div>
      </div>

      <div class="card-footer">
        <div class="teacher-info">
          <span class="teacher-label">Maestro:</span>
          <span class="teacher-name">Hna. Patricia</span>
        </div>
        <div class="group-info">
          <span class="group-badge">12 niños inscritos</span>
        </div>
      </div>
    </div>

    <div class="chips-row">
      <span class="chip chip-green">● Activo</span>
      <span class="chip chip-blue">● Primarios</span>
      <span class="chip chip-gold">● 3er Trimestre</span>
    </div>
  </div>
</template>

<style scoped>
.escuela-visual {
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.child-card {
  background: var(--bg-surface);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 16px;
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  background: rgba(59, 130, 246, 0.08);
  border-bottom: 1px solid rgba(59, 130, 246, 0.15);
}

.child-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(59, 130, 246, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.child-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.child-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-white);
}

.child-age {
  font-size: 12px;
  color: var(--text-mid);
}

.card-section {
  padding: 14px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.card-section:last-of-type {
  border-bottom: none;
}

.section-title {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.tutor-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tutor-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-white);
}

.tutor-phone {
  font-size: 12px;
  color: var(--text-mid);
}

.attendance-row {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.attendance-mark {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
}

.attendance-mark.present {
  background: rgba(16, 185, 129, 0.15);
  color: var(--emerald);
}

.attendance-mark.absent {
  background: rgba(224, 92, 92, 0.15);
  color: var(--danger);
}

.attendance-stats {
  display: flex;
  align-items: center;
  gap: 8px;
}

.avg-label {
  font-size: 12px;
  color: var(--text-dim);
}

.avg-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--emerald);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.02);
}

.teacher-info {
  display: flex;
  gap: 6px;
}

.teacher-label {
  font-size: 11px;
  color: var(--text-dim);
}

.teacher-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-white);
}

.group-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  background: rgba(59, 130, 246, 0.12);
  color: var(--blue);
}

.chips-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.chip {
  font-size: 10px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

@media (max-width: 768px) {
  .card-header {
    padding: 12px;
    gap: 10px;
  }
  .child-avatar {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
  .child-name {
    font-size: 14px;
  }
  .card-section {
    padding: 10px 12px;
  }
  .attendance-mark {
    width: 26px;
    height: 26px;
    font-size: 12px;
  }
}
</style>
