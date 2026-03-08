<script setup>
/**
 * CalendarVisual.vue
 * Visual component showing a mini monthly calendar with events.
 */
const days = Array.from({ length: 35 }, (_, i) => {
  const day = i + 1
  const events = []
  
  if (day === 7 || day === 14 || day === 21 || day === 28) {
    events.push('gold')
  }
  if (day === 12) {
    events.push('danger')
  }
  if (day === 18 || day === 25) {
    events.push('emerald')
  }
  
  return { day: day <= 28 ? day : '', events }
})

const events = [
  { icon: '●', color: 'emerald', name: 'Ensayo Alabanza', time: 'Vie 7PM · Salón Principal', status: 'confirmed' },
  { icon: '●', color: 'gold', name: 'Reunión Damas', time: 'Sáb 10AM · Salón 2', status: 'confirmed' },
  { icon: '●', color: 'danger', name: 'Conflicto', time: 'Resuelto automáticamente', status: 'resolved' },
]
</script>

<template>
  <div class="calendar-visual">
    <div class="cal-header">
      <span class="cal-title">Marzo 2025</span>
      <div class="cal-nav">
        <span class="nav-arrow">‹</span>
        <span class="nav-arrow">›</span>
      </div>
    </div>

    <div class="cal-weekdays">
      <span>Dom</span>
      <span>Lun</span>
      <span>Mar</span>
      <span>Mié</span>
      <span>Jue</span>
      <span>Vie</span>
      <span>Sáb</span>
    </div>

    <div class="cal-grid">
      <div 
        v-for="(d, idx) in days" 
        :key="idx" 
        class="cal-day"
        :class="{ 'day-empty': !d.day }"
      >
        <span class="day-num">{{ d.day }}</span>
        <div v-if="d.events.length" class="day-dots">
          <span 
            v-for="(color, cIdx) in d.events" 
            :key="cIdx" 
            class="day-dot"
            :class="`dot-${color}`"
          ></span>
        </div>
      </div>
    </div>

    <div class="cal-events">
      <div v-for="(event, idx) in events" :key="idx" class="event-pill">
        <span class="event-dot" :class="`dot-${event.color}`">{{ event.icon }}</span>
        <div class="event-info">
          <span class="event-name">{{ event.name }}</span>
          <span class="event-time">{{ event.time }}</span>
        </div>
        <span v-if="event.status === 'confirmed'" class="event-check">✓</span>
        <span v-else class="event-resolved">{{ event.status }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calendar-visual {
  background: var(--bg-surface);
  border: 1px solid rgba(59, 130, 246, 0.15);
  border-radius: 20px;
  padding: 24px;
  width: 100%;
  max-width: 100%;
}

.cal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.cal-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-white);
}

.cal-nav {
  display: flex;
  gap: 8px;
}

.nav-arrow {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-mid);
  cursor: pointer;
  font-size: 16px;
}

.cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
}

.cal-weekdays span {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-dim);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 20px;
}

.cal-day {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.02);
  position: relative;
}

.day-empty {
  background: transparent;
}

.day-num {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-mid);
}

.cal-day:not(.day-empty) .day-num {
  color: var(--text-white);
}

.day-dots {
  display: flex;
  gap: 2px;
  position: absolute;
  bottom: 4px;
}

.day-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
}

.dot-emerald { background: var(--emerald); }
.dot-gold { background: var(--gold); }
.dot-danger { background: var(--danger); }

.cal-events {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.event-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
}

.event-dot {
  font-size: 8px;
}

.event-dot.dot-emerald { color: var(--emerald); }
.event-dot.dot-gold { color: var(--gold); }
.event-dot.dot-danger { color: var(--danger); }

.event-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.event-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-white);
}

.event-time {
  font-size: 10px;
  color: var(--text-dim);
}

.event-check {
  font-size: 12px;
  color: var(--emerald);
  font-weight: 700;
}

@media (max-width: 768px) {
  .calendar-visual {
    padding: 16px;
  }
  .cal-title {
    font-size: 14px;
  }
  .nav-arrow {
    width: 24px;
    height: 24px;
  }
  .cal-grid {
    gap: 3px;
  }
  .day-num {
    font-size: 10px;
  }
  .event-pill {
    padding: 8px 10px;
  }
  .event-name {
    font-size: 11px;
  }
}
</style>
