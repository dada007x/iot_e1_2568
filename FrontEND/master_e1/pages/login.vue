<template>
  <v-app>
    <v-main class="login-page">
      <v-container class="d-flex align-center justify-center fill-height">
        <v-card class="login-card" elevation="8">
          <!-- Title -->
          <v-card-title class="title-text">
            👔 Corporate Login
          </v-card-title>

          <!-- Form -->
          <v-card-text>
            <v-form ref="form" v-model="isValid">
              <!-- Email -->
              <v-text-field
                v-model="email"
                :rules="[rules.required, rules.email]"
                label="Email Address"
                placeholder="you@example.com"
                prepend-inner-icon="mdi-email-outline"
                variant="outlined"
                clearable
                class="mb-4 elegant-input"
              ></v-text-field>

              <!-- Password -->
              <v-text-field
                v-model="password"
                :rules="[rules.required]"
                label="Password"
                placeholder="••••••••"
                type="password"
                prepend-inner-icon="mdi-lock-outline"
                variant="outlined"
                clearable
                class="elegant-input"
              ></v-text-field>

              <!-- Buttons -->
              <v-btn
                class="mt-6 login-btn"
                block
                size="large"
                rounded
                @click="doLogin"
              >
                Sign In
              </v-btn>

              <v-btn
                class="mt-3 reset-btn"
                block
                size="large"
                rounded
                variant="outlined"
                @click="reset"
              >
                Clear
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      email: "",
      password: "",
      isValid: false,
      rules: {
        required: (v) => !!v || "This field is required",
        email: (v) =>
          /.+@.+\..+/.test(v) || "E-mail must be valid",
      },
    };
  },
  methods: {
    async doLogin() {
      if (!this.$refs.form.validate()) return;

      try {
        const res = await axios.post("http://localhost:7000/login", {
          email: this.email,
          password: this.password,
        });

        if (res.data.status === "ok") {
          localStorage.setItem("token", res.data.token);
          this.$router.push("/showData");
        } else {
          alert("Invalid email or password.");
          this.reset();
        }
      } catch (err) {
        console.error(err);
        alert("Server error. Please try again later.");
      }
    },
    reset() {
      this.email = "";
      this.password = "";
      if (this.$refs.form) this.$refs.form.resetValidation();
    },
  },
};
</script>

<style scoped>
/* Page Background */
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e2a38, #2c3e50);
  font-family: "Segoe UI", sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Card Styling */
.login-card {
  width: 400px;
  padding: 2rem;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 4px 25px rgba(0,0,0,0.15);
  text-align: center;
  color: #2c3e50;
}

/* Title */
.title-text {
  font-size: 1.6rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
}

/* Inputs */
.elegant-input input {
  color: #2c3e50 !important;
}
.elegant-input .v-input__control {
  border-radius: 8px;
}

/* Login Button */
.login-btn {
  background: linear-gradient(45deg, #2c3e50, #34495e);
  color: #fff;
  font-weight: bold;
  letter-spacing: 0.5px;
  transition: 0.3s ease;
}
.login-btn:hover {
  background: linear-gradient(45deg, #1e2a38, #2c3e50);
  transform: translateY(-2px);
}

/* Reset Button */
.reset-btn {
  border-color: #2c3e50;
  color: #2c3e50;
  font-weight: bold;
  transition: 0.3s ease;
}
.reset-btn:hover {
  background: #2c3e50;
  color: #fff;
}
</style>
