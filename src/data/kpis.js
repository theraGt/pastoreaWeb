/**
 * kpis.js
 * Data for the Dashboard KPI cards.
 */
export const kpis = [
  {
    icon: '👥',
    value: '247',
    label: 'Miembros activos',
    delta: '↑ +12% este mes',
    deltaType: 'up',
    color: 'gold'
  },
  {
    icon: '✅',
    value: '94%',
    label: 'Asistencia promedio',
    delta: '↑ +3% vs. anterior',
    deltaType: 'up',
    color: 'green'
  },
  {
    icon: '🎼',
    value: '12',
    label: 'Ministerios activos',
    delta: '→ Sin cambio',
    deltaType: 'neutral',
    color: 'blue'
  },
  {
    icon: '⚠️',
    value: '3',
    label: 'Miembros en riesgo',
    delta: '↑ Requiere atención',
    deltaType: 'down',
    color: 'red'
  }
]
