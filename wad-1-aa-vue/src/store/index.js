import { createStore } from 'vuex';

const store = createStore({
  state() {
    return {
      posts: [
        { id: 1, title: 'Tartu 2025', text: 'Tartu kevadine vaade.', date: '2025-10-10', image: '', likes: 0 },
        { id: 2, title: 'Lab info', text: 'Lab on täna ruumis 214.', date: '2025-10-09', image: '', likes: 0 },
        { id: 3, title: 'Post 3', text: 'mingi tekst siia pls.', date: '2025-10-08', image: '', likes: 0 },
        { id: 4, title: 'Post 4', text: 'mingi tekst siia pls.', date: '2025-10-07', image: '', likes: 0 },
        { id: 5, title: 'Post 5', text: 'mingi tekst siia pls.', date: '2025-10-06', image: '', likes: 0 },
        { id: 6, title: 'Post 6', text: 'mingi tekst siia pls.', date: '2025-10-05', image: '', likes: 0 },
        { id: 7, title: 'Post 7', text: 'mingi tekst siia pls.', date: '2025-10-04', image: '', likes: 0 },
        { id: 8, title: 'Post 8', text: 'mingi tekst siia pls.', date: '2025-10-03', likes: 0 },
        { id: 9, title: 'Post 9', text: 'mingi tekst siia pls.', date: '2025-10-02', likes: 0 },
        { id: 10, title: 'Post 10', text: 'mingi tekst siia pls.', date: '2025-10-01', likes: 0 }
      ]
    };
  },
  mutations: {
    likePost(state, id) {
      const p = state.posts.find(p => p.id === id);
      if (p) p.likes++;
    },
    resetLikes(state) {
      state.posts.forEach(p => {
        p.likes = 0;
      });
    }
  }
});

export default store;
