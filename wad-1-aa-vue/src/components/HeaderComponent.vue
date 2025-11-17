<template>
  <header class="site-header">
    <nav class="nav-bar">
      <a
        href="#"
        :class="{ active: currentPage === 'main' }"
        @click.prevent="$emit('navigate', 'main')"
      >
        Main
      </a>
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
  props: {
    currentPage: {
      type: String,
      required: true
    }
  }
};
</script>
