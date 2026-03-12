import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { IonicVue } from '@ionic/vue'

// Importem el listener que vam crear abans
import { iniciarListenerAutenticacio } from "@/firebase/authListener"

/* Estils d'Ionic */
import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/flex-utils.css'

import './style.css'

// Creem l'aplicació Vue
const app = createApp(App)

// Afegim Ionic i el router
app.use(IonicVue)
app.use(router)

// Iniciem el listener d'autenticació
// Això comprova automàticament si hi ha un usuari loguejat
// i carrega les seves dades des de Firestore
iniciarListenerAutenticacio()

// Muntem l'aplicació al DOM
app.mount('#app')