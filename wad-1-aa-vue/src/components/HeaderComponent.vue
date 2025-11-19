<template>
  <header class="site-header">
    <nav class="nav-bar">
      <!-- Main page link, adds CSS class 'active' when current page is 'main'-->
      <a
        href="#"
        :class="{ active: currentPage === 'main' }"
        @click.prevent="$emit('navigate', 'main')"
      >
        Main 
      </a>
      <!-- Signup page link, adds CSS class 'active' when current page is 'signup'-->
      <a
        href="#"
        :class="{ active: currentPage === 'signup' }"
        @click.prevent="$emit('navigate', 'signup')"
      >
        Signup
      </a>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'HeaderComponent',

  // Props allow app.vue to pass data into this component
  props: {
    currentPage: {
      type: String,
      required: true
    }
  }
};
</script>

<style scoped>

</style>
