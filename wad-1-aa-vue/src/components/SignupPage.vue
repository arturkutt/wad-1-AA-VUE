<template>
  <section class="signup-page">
    <!--<h2>Signup page</h2> -->

    <div class="signup-inner">
      <!-- prevent stops page refresh-->
      <form id="signupForm" @submit.prevent="onSubmit" class="signup-form">
        <div class="form-row">
          <label> Email </label>
          <input type="email" v-model="email" required />
        </div>
        
        <div class="form-row">
          <label>Password </label>
          <input type="password" v-model="password" required />
        </div>

        <button class="button" type="submit">Signup</button>
    </form>
    
    </div>

     <div class="validation-div">   
      <p 
        v-if="message" 
        :class="['validation-message', isValid ? 'valid' : 'invalid']"
        >
        {{ message }}
      </p>
    </div>

  </section>
</template>

<script>
export default {
  name: 'SignupPage',
  data() {
    return {
      email: '',
      password: '',
      message: '',
      isValid: false
    };
  },

  // checks password rules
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
      if (!/_/.test(pw)) {
        errors.push('should include the character "_"');
      }

      return errors;
    },

    // method for signup, that uses validatePassword method
    onSubmit() {
      const errors = this.validatePassword(this.password);
      if (errors.length === 0) {
        this.isValid = true;
        this.message = 'Password is valid.';
      } else {
        this.isValid = false;
        this.message = 'The password is not valid - ' + errors.join(', ');
      }
    }
  }
};
</script>
