<script setup>
/**
 * MemberRow.vue
 * Row component for the Semáforo pastoral visual.
 */
defineProps({
  initials: String,
  name: String,
  role: String,
  avatarColor: String,
  statusColor: String,
  statusLabel: String
})
</script>

<template>
  <div class="mem-row">
    <div class="mem-av" :style="{ background: avatarColor }">{{ initials }}</div>
    <div>
      <div class="mem-name">{{ name }}</div>
      <div class="mem-role">{{ role }}</div>
    </div>
    <div class="sema-ind">
      <div class="sema-dot" :style="{ background: statusColor }"></div>
      <div class="sema-wks">{{ statusLabel }}</div>
    </div>
  </div>
</template>

<style scoped>
.mem-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.mem-row:last-of-type {
    border: none;
}

.mem-av {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
}

.mem-name {
    font-size: 12px;
    font-weight: 700;
    color: var(--text-white);
}

.mem-role {
    font-size: 10px;
    color: var(--text-dim);
}

.sema-ind {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
    margin-left: auto;
}

.sema-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
}

.sema-wks {
    font-size: 9px;
    color: var(--text-dim);
}
</style>
