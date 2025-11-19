import { createApp } from 'vue';
import App from './App.vue'; // root component of application
import store from './store'; // vuex store
import './assets/main.css'; // stylesheet

// creates vue application
createApp(App)
  // makes the vuex stroe available to all components
  .use(store)
  // mount app.vue component to element with id='app'
  .mount('#app');
