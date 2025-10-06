<script setup>
// Pas besoin de logique pour l'instant, mais tu pourrais ajouter
// ton form handling ici plus tard
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const handleLogin = () => {
  console.log('Email:', email.value)
  console.log('Password:', password.value)
  // Tu pourras ici faire ton appel API, redirection, etc.
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-center vh-100 bg-light">
    <div class="card shadow-lg p-4" style="width: 100%; max-width: 400px; border-radius: 1rem;">
      <div class="text-center mb-4">
        <h2 class="fw-bold text-danger mb-1">Bienvenue 👋</h2>
        <p class="text-muted mb-0">Connecte-toi pour continuer</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="email" class="form-label">Adresse email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="form-control form-control-lg"
            placeholder="exemple@email.com"
            required
          />
        </div>

        <div class="mb-4">
          <label for="password" class="form-label">Mot de passe</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="form-control form-control-lg"
            placeholder="********"
            required
          />
        </div>

        <button type="submit" class="btn btn-danger w-100 btn-lg">
          Se connecter
        </button>

        <div class="text-center mt-3">
          <small class="text-muted">
            Pas encore de compte ?
            <a href="#" class="text-decoration-none">Créer un compte</a>
          </small>
        </div>
      </form>
    </div>
  </div>
</template>
