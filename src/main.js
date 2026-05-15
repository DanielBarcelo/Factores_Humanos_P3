import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import VCalendar from 'v-calendar';
import 'v-calendar/style.css';

const app = createApp(App) // 1. Creamos la app y la guardamos en la variable

app.use(VCalendar, {})     // 2. Le decimos a la app que use el plugin

app.mount('#app')          // 3. Montamos la app en el DOM