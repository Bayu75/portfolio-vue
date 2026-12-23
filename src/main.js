import { createApp } from 'vue'
import sal from 'sal.js'
import 'sal.js/dist/sal.css'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
sal({ once: true, thre0shold:.15 })
