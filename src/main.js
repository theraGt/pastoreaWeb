/**
 * main.js
 * Entry point for the Vue 3 application.
 * Imports global styles and mounts the App component.
 */
import { createApp } from 'vue'
import App from './App.vue'

// Import global styles
import './assets/styles/variables.css'
import './assets/styles/global.css'

createApp(App).mount('#app')
