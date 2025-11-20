<template>
  <!-- Renders a post if a with the id exists in store/index.js-->
  <article v-if="post" class="post">

    <header class="post-header">
      <h3>{{ post.title }}</h3>
      <span class="date">{{ formattedDate }}</span>
    </header>

    <div class="post-body">
      <img v-if="post.image" :src="post.image" alt="Post image" class="post-image">
      <p>{{ post.text }}</p>
    </div>

    <footer class="post-footer">
      <!-- triggers likePost method-->
      <button @click="likePost" class="like-button"> 
        Like {{ post.likes }}
      </button>
    </footer>

  </article>
</template>

<script>
export default {
  name: 'PostComponent',
  props: {
    postId: {
      type: Number,
      required: true
    }
  },
  computed: {
    post() {
      // component finds its post in store/index.js
      return this.$store.state.posts.find(p => p.id === this.postId);
    },
    // for date formatting
    formattedDate() {
      if (!this.post) return '';
      const d = new Date(this.post.date);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  },

  // method commits mutation
  methods: {
    likePost() {
      this.$store.commit('likePost', this.postId);
    }
  }
};
</script>
