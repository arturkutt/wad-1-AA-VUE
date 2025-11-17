<template>
  <div id="app">
    <HeaderComponent
      :current-page="currentPage"
      @navigate="currentPage = $event"
    />

    <main class="content">
      <MainPage v-if="currentPage === 'main'" />
      <SignupPage v-else />
    </main>

    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from './components/HeaderComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
import MainPage from './components/MainPage.vue';
import SignupPage from './components/SignupPage.vue';

export default {
  name: 'App',
  components: {
    HeaderComponent,
    FooterComponent,
    MainPage,
    SignupPage
  },
  data() {
    return {
      currentPage: 'main' // 'main' või 'signup'
    };
  }
};
</script>
