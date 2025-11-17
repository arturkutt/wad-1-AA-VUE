<template>
  <section class="signup-page">
    <h2>Signup page</h2>

    <form @submit.prevent="onSubmit" class="signup-form">
      <label>
        Email
        <input type="email" v-model="email" required />
      </label>

      <label>
        Password
        <input type="password" v-model="password" required />
      </label>

      <button type="submit">Signup</button>
    </form>

    <p v-if="message" class="validation-message">
      {{ message }}
    </p>
  </section>
</template>

<script>
export default {
  name: 'SignupPage',
  data() {
    return {
      email: '',
      password: '',
      message: ''
    };
  },
  methods: {
    validatePassword(pw) {
      const errors = [];

      if (pw.length < 8 || pw.length >= 15) {
        errors.push('length 8–14 characters');
      }
      if (!/[A-Z]/.test(pw)) {
        errors.push('includes at least one uppercase alphabet character');
      }
      const lowercaseCount = (pw.match(/[a-z]/g) || []).length;
      if (lowercaseCount < 2) {
        errors.push('includes at least two lowercase alphabet characters');
      }
      if (!/[0-9]/.test(pw)) {
        errors.push('includes at least one numeric value');
      }
      if (!/^[A-Z]/.test(pw)) {
        errors.push('should start with an uppercase alphabet');
      }
      if (!/-/.test(pw)) {
        errors.push('should include the character "-"');
      }

      return errors;
    },
    onSubmit() {
      const errors = this.validatePassword(this.password);
      if (errors.length === 0) {
        this.message = 'Password is valid.';
      } else {
        this.message =
          'The password is not valid - ' + errors.join(', ');
      }
    }
  }
};
</script>
