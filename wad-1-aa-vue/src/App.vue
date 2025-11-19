<template>
  <div id="app">
    <!-- HeaderComponent knows on which page we are currently(currentPage).
         @navigate action comes from HeaderComponent, if user clicks on button, then Header send new page name
         currentPage = $event : update currentPage value with sent value. -->
    <HeaderComponent
      :current-page="currentPage"
      @navigate="currentPage = $event"
    />

    <main class="content">
      <!-- if currentPage === 'main', show MainPage component -->
      <MainPage v-if="currentPage === 'main'" />
      <!-- else show SignupPage -->
      <SignupPage v-else />
    </main>
    <!-- Footer is always shown-->
    <FooterComponent />
  </div>
</template>

<script>
// import components which app.vue uses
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
      // currentpage holds info, which page is currently open
      currentPage: 'main' // could be 'main' or 'signup'
    };
  }
};
</script>

<style>

</style>
