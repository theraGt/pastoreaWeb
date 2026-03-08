<script setup>
/**
 * FinanzasVisual.vue
 * Visual component showing a financial report panel.
 */
const categories = [
  { name: 'Ofrendas generales', amount: 10200, max: 12000, color: 'emerald' },
  { name: 'Diezmos', amount: 6800, max: 10000, color: 'gold' },
  { name: 'Donaciones esp.', amount: 1450, max: 5000, color: 'blue' },
]

const total = categories.reduce((sum, cat) => sum + cat.amount, 0)
</script>

<template>
  <div class="finanzas-visual">
    <div class="report-card">
      <div class="report-header">
        <span class="report-title">Reporte Febrero 2025</span>
      </div>
      
      <div class="report-total">
        <span class="total-label">Total recibido este mes</span>
        <span class="total-amount">Q {{ total.toLocaleString() }}</span>
      </div>

      <div class="report-categories">
        <div v-for="(cat, idx) in categories" :key="idx" class="category-row">
          <div class="cat-info">
            <span class="cat-name">{{ cat.name }}</span>
            <span class="cat-amount">Q {{ cat.amount.toLocaleString() }}</span>
          </div>
          <div class="cat-bar">
            <div 
              class="cat-fill" 
              :class="`fill-${cat.color}`"
              :style="{ width: `${(cat.amount / cat.max) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>

      <div class="report-chip">
        ✓ Generado automáticamente · 28 feb 11:45 AM
      </div>
    </div>
  </div>
</template>

<style scoped>
.finanzas-visual {
  width: 100%;
  max-width: 100%;
}

.report-card {
  background: var(--bg-surface);
  border: 1px solid rgba(57, 255, 20, 0.2);
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.report-header {
  text-align: center;
  margin-bottom: 20px;
}

.report-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-mid);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.report-total {
  text-align: center;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.total-label {
  display: block;
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.total-amount {
  font-family: 'Cormorant Garamond', serif;
  font-size: 52px;
  font-weight: 700;
  color: var(--neon-green);
  line-height: 1;
  text-shadow: 0 0 15px rgba(57, 255, 20, 0.4);
}

.report-categories {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
}

.category-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cat-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cat-name {
  font-size: 13px;
  color: var(--text-white);
  font-weight: 500;
}

.cat-amount {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-mid);
}

.cat-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  overflow: hidden;
}

.cat-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.fill-emerald { 
  background: var(--neon-green); 
  box-shadow: 0 0 10px rgba(57, 255, 20, 0.5);
}
.fill-gold { background: var(--gold); }
.fill-blue { background: var(--blue); }

@media (max-width: 768px) {
  .report-card {
    padding: 18px;
  }
  .total-amount {
    font-size: 38px;
  }
  .report-chip {
    padding: 6px 12px;
  }
}
</style>
