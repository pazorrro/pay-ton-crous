<script setup>
import { ref, onMounted } from 'vue'
import { io } from 'socket.io-client'
import expressXClient from '@jcbuisson/express-x-client/src'

// --- Socket / client (simple, local) ---
// Si tu as déjà un plugin Nuxt ou un service global, préfère-le.
const socket = io("http://localhost:8080", { transports: ["websocket"] })
const app = expressXClient(socket)

// --- Form state ---
const pseudo = ref('')
const email = ref('')
const password = ref('')
const photo = ref('') // optionnel: URL

const loading = ref(false)
const error = ref('')
const success = ref('')

// redirection si déjà connecté
onMounted(async () => {
  if (process.client) {
    const stored = sessionStorage.getItem('pseudo_user')
    if (stored && stored !== 'null') {
      // déjà connecté -> redirection
      window.location.href = '/'
    }
  }
})

async function handleSignup() {
  error.value = ''
  success.value = ''

  if (!pseudo.value || !email.value || !password.value) {
    error.value = 'Tous les champs obligatoires.'
    return
  }

  loading.value = true

  try {
    // Vérifier si le pseudo existe
    const existing = await app.service('user').findUnique({ where: { pseudo: pseudo.value } })
    if (existing) {
      error.value = "Ce pseudo est déjà pris. Choisis-en un autre."
      return
    }

    // IMPORTANT: idéalement, hash le mot de passe côté serveur avant stockage.
    // Ici on envoie tel quel parce que l'API actuelle attend `mdp`.
    await app.service('user').create({
      pseudo: pseudo.value,
      mdp: password.value,
      email: email.value,
      photo: photo.value || '',
      ecole: ''
    })

    // Sauvegarde session et redirection
    sessionStorage.setItem('pseudo_user', pseudo.value)
    success.value = 'Compte créé — redirection...'
    setTimeout(() => (window.location.href = '/'), 800)

  } catch (err) {
    console.error('Signup error', err)
    error.value = 'Erreur lors de la création du compte.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-center vh-100 bg-light">
    <div class="card shadow-lg p-4" style="width:100%; max-width:420px; border-radius:1rem;">
      <div class="text-center mb-4">
        <h2 class="fw-bold text-danger mb-1">Créer un compte</h2>
        <p class="text-muted mb-0">Remplis le formulaire pour t'inscrire</p>
      </div>

      <form @submit.prevent="handleSignup" novalidate>
        <div class="mb-3">
          <label for="pseudo" class="form-label">Pseudo</label>
          <input id="pseudo" v-model="pseudo" type="text" class="form-control form-control-lg" placeholder="Ton pseudo" required />
        </div>

        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input id="email" v-model="email" type="email" class="form-control form-control-lg" placeholder="exemple@mail.com" required />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Mot de passe</label>
          <input id="password" v-model="password" type="password" class="form-control form-control-lg" placeholder="********" required />
        </div>

        <div class="mb-3">
          <label for="photo" class="form-label">Photo (URL, optionnel)</label>
          <input id="photo" v-model="photo" type="text" class="form-control form-control-lg" placeholder="Lien vers ta photo" />
        </div>

        <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
        <div v-if="success" class="alert alert-success" role="alert">{{ success }}</div>

        <button type="submit" class="btn btn-danger w-100 btn-lg" :disabled="loading">
          <span v-if="!loading">Créer un compte</span>
          <span v-else>Création...</span>
        </button>

        <div class="text-center mt-3">
          <small class="text-muted">Déjà un compte ? <a href="/login" class="text-decoration-none">Se connecter</a></small>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.card { max-width: 480px; }
</style>
