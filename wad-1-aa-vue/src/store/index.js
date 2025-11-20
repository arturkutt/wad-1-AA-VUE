import { createStore } from 'vuex';

const store = createStore({
  state() {
    return {
      posts: [
        { id: 1, title: 'Tartu 2025', text: 'Tartu in the spring.', date: '2025-10-10', image: '/images/spring-tartu.jpg', likes: 0 },
        { id: 2, title: 'Lab info', text: 'Lab is in room 214.', date: '2025-10-09', image: '', likes: 0 },
        { id: 3, title: 'Notice', text: 'Jasper can\'t participate in homework 3 lab', date: '2025-10-08', image: '', likes: 0 },
        { id: 4, title: 'Cat', text: 'Funny cat ha aha', date: '2025-10-07', image: '/images/funny-cat.jpeg', likes: 1 },
        { id: 5, title: 'Dog', text: 'Funny dog ha ha.', date: '2025-10-06', image: '/images/funny-dog.jpg', likes: 0 },
        { id: 6, title: 'Viral', text: 'This is the most viral post', date: '2025-10-05', image: '', likes: 8289 },
        { id: 7, title: 'Announcement', text: 'First snow today.', date: '2025-10-04', image: '', likes: 0 },
        { id: 8, title: 'Advertisement', text: 'Vote Kris Kärner!', date: '2025-10-03', likes: 987 },
        { id: 9, title: 'Prediction', text: 'This post will have atleast 3 likes', date: '2025-10-02', likes: 3 },
        { id: 10, title: 'First', text: 'This is the first post', date: '2025-10-01', likes: 0 }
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
