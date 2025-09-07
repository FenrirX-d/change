import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia'
import piniaPersist from 'pinia-plugin-persistedstate'
import ErrorNotifier from './components/ErrorNotifier.vue'
import RatesTable from './components/RatesTable.vue'
import ExchangeForm from './components/ExchangeForm.vue'
import HistoryList from './components/HistoryList.vue'
import { IMaskDirective } from 'vue-imask'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPersist)

app.use(pinia)
app.component('ErrorNotifier', ErrorNotifier)
app.component('RatesTable', RatesTable)
app.component('ExchangeForm', ExchangeForm)
app.component('HistoryList', HistoryList)
app.directive('imask', IMaskDirective as any)

app.mount('#app')
