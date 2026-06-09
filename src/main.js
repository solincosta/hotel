import { createApp } from 'vue'
import App from './App.vue'
import axios from 'axios'
import VueAxios from 'vue-axios'
import router from './router'

import CardComponent from '@/components/CardComponent.vue';

const app = createApp(App).use(router)

app.component('card-component', CardComponent)

app.use(VueAxios, axios)



app.mount('#app')
