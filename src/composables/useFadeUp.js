/**
 * useFadeUp.js
 * Composable that uses IntersectionObserver to detect when an element
 * enters the viewport, enabling fade-up animations.
 */
import { ref, onMounted } from 'vue'

export function useFadeUp() {
  const el = ref(null)
  const isVisible = ref(false)

  onMounted(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          // Once visible, we can stop observing
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.1
    })

    if (el.value) {
      observer.observe(el.value instanceof Element ? el.value : el.value.$el || el.value)
    }
  })

  return {
    el,
    isVisible
  }
}
