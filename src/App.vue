<script setup>
/**
 * App.vue
 * Main layout component that assembles all page sections.
 */
import AppNav from './components/layout/AppNav.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import ProblemSection from './components/sections/ProblemSection.vue'
import FeaturesSection from './components/sections/FeaturesSection.vue'
import DashboardSection from './components/sections/DashboardSection.vue'
import ImplSection from './components/sections/ImplSection.vue'
import PricingSection from './components/sections/PricingSection.vue'
import TestimonialsSection from './components/sections/TestimonialsSection.vue'
import CtaSection from './components/sections/CtaSection.vue'
</script>

<template>
  <!-- Ambient background elements -->
  <div class="ambient"></div>
  <div class="grid-overlay"></div>

  <AppNav />
  
  <main>
    <HeroSection />
    <ProblemSection id="problem" />
    <FeaturesSection id="modules" />
    <DashboardSection id="dashboard" />
    <ImplSection id="implementacion" />
    <PricingSection id="pricing" />
    <TestimonialsSection id="testimonials" />
    <CtaSection id="demo" />
  </main>

  <AppFooter />
</template>

<style>
/* App-wide transitions or layout fixes can go here, but most are in global.css */
</style>
