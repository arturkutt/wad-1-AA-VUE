<template>
  <section class="main-page">
    <!--<h2>Main page</h2> -->


    <div class="page-layout">

      <aside class="sidebar left"></aside>

      <!-- Read posts from store/index.js and makess one Postcomponent for each post-->
      <main class="posts">
        <PostComponent
          v-for="p in posts"
          :key="p.id"
          :post-id="p.id"
        />
      </main>

      <aside class="sidebar right"></aside>
    </div>

    <div class="button-div">
    <button @click="resetLikes" class="button">
      Reset likes
    </button>
    </div>
  </section>
</template>

<script>
import PostComponent from './PostComponent.vue';

export default {
  name: 'MainPage',
  // registers child component
  components: { PostComponent },
  computed: {
    posts() {
      // when posts have changes re-render them
      return this.$store.state.posts;
    }
  },

  // method commits resetLikes mutation from store/index.js
  methods: {
    resetLikes() {
      this.$store.commit('resetLikes');
    }
  }
};
</script>
