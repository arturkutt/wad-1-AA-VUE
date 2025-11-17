<template>
  <article v-if="post" class="post">
    <header class="post-header">
      <h3>{{ post.title }}</h3>
      <span class="date">{{ formattedDate }}</span>
    </header>

    <div class="post-body">
      <p>{{ post.text }}</p>
    </div>

    <footer class="post-footer">
      <button @click="likePost">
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
      return this.$store.state.posts.find(p => p.id === this.postId);
    },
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
  methods: {
    likePost() {
      this.$store.commit('likePost', this.postId);
    }
  }
};
</script>
