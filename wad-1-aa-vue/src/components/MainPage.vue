<template>
  <section class="main-page">
    <h2>Main page</h2>

    <button @click="resetLikes" class="reset-btn">
      Reset likes
    </button>

    <div class="posts">
      <PostComponent
        v-for="p in posts"
        :key="p.id"
        :post-id="p.id"
      />
    </div>
  </section>
</template>

<script>
import PostComponent from './PostComponent.vue';

export default {
  name: 'MainPage',
  components: { PostComponent },
  computed: {
    posts() {
      return this.$store.state.posts;
    }
  },
  methods: {
    resetLikes() {
      this.$store.commit('resetLikes');
    }
  }
};
</script>
