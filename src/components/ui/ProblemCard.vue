<script setup>
/**
 * ProblemCard.vue
 * Card for the ProblemSection with hover flip effect.
 */
import { useFadeUp } from '../../composables/useFadeUp'

defineProps({
    icon: String,
    title: String,
    text: String,
    color: {
        type: String,
        default: 'gold'
    },
    delay: String,
    solutionIcon: String,
    solutionTitle: String,
    solutionText: String
})

const { el, isVisible } = useFadeUp()
</script>

<template>
    <div ref="el" class="prob-card fu" :class="[`c-${color}`, delay, { vis: isVisible }]">
        <!-- Estado: Problema -->
        <div class="card-state card-problem">
            <span class="prob-icon">{{ icon }}</span>
            <h3>{{ title }}</h3>
            <p>{{ text }}</p>
        </div>

        <!-- Estado: Solución -->
        <div class="card-state card-solution">
            <span class="prob-icon">{{ solutionIcon }}</span>
            <h3>{{ solutionTitle }}</h3>
            <p>{{ solutionText }}</p>
            <div class="solution-chip">✓ Resuelto con Pastorea</div>
        </div>
    </div>
</template>

<style scoped>
.prob-card {
    border-radius: 16px;
    padding: 28px;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.3s, background 0.3s, border-color 0.3s;
    min-height: 200px;
    display: flex;
    flex-direction: column;
}

.prob-card:hover {
    transform: translateY(-4px);
}

.prob-card:focus-within {
    transform: translateY(-4px);
}

.prob-card:focus-within .card-problem {
    opacity: 0;
    transform: translateY(-8px);
}

.prob-card:focus-within .card-solution {
    opacity: 1;
    transform: translateY(0);
}

.prob-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    border-radius: 3px 3px 0 0;
}

.prob-card.c-gold {
    background: rgba(201, 147, 58, 0.06);
    border: 1px solid rgba(201, 147, 58, 0.15);
}

.prob-card.c-gold::before {
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
}

.prob-card.c-gold:hover {
    background: rgba(201, 147, 58, 0.18);
    border-color: rgba(201, 147, 58, 0.5);
    box-shadow: 0 8px 32px rgba(201, 147, 58, 0.15);
}

.prob-card.c-green {
    background: rgba(16, 185, 129, 0.06);
    border: 1px solid rgba(16, 185, 129, 0.15);
}

.prob-card.c-green::before {
    background: linear-gradient(90deg, var(--emerald), #34d399);
}

.prob-card.c-green:hover {
    background: rgba(16, 185, 129, 0.15);
    border-color: rgba(16, 185, 129, 0.5);
    box-shadow: 0 8px 32px rgba(16, 185, 129, 0.15);
}

.prob-card.c-blue {
    background: rgba(59, 130, 246, 0.06);
    border: 1px solid rgba(59, 130, 246, 0.15);
}

.prob-card.c-blue::before {
    background: linear-gradient(90deg, var(--blue), #93c5fd);
}

.prob-card.c-blue:hover {
    background: rgba(59, 130, 246, 0.15);
    border-color: rgba(59, 130, 246, 0.5);
    box-shadow: 0 8px 32px rgba(59, 130, 246, 0.15);
}

.card-state {
    transition: opacity 0.3s ease, transform 0.3s ease;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.card-problem {
    opacity: 1;
    transform: translateY(0);
}

.card-solution {
    opacity: 0;
    transform: translateY(8px);
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 28px;
    display: flex;
    flex-direction: column;
}

.prob-card:hover .card-problem {
    opacity: 0;
    transform: translateY(-8px);
}

.prob-card:hover .card-solution {
    opacity: 1;
    transform: translateY(0);
}

.prob-card:focus-within .card-problem {
    opacity: 0;
    transform: translateY(-8px);
}

.prob-card:focus-within .card-solution {
    opacity: 1;
    transform: translateY(0);
}

.prob-icon {
    font-size: 30px;
    margin-bottom: 14px;
    display: block;
}

.prob-card h3 {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-white);
    margin-bottom: 8px;
}

.prob-card p {
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.6;
    margin-top: auto;
}

.solution-chip {
    display: inline-flex;
    align-items: center;
    margin-top: auto;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 20px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(16, 185, 129, 0.3);
    color: #10b981;
    align-self: flex-start;
}

@media (hover: none) and (pointer: coarse) {
    .prob-card:active .card-problem {
        opacity: 0;
        transform: translateY(-8px);
    }

    .prob-card:active .card-solution {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
