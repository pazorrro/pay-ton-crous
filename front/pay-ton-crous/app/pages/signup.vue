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
const uploader = ref(null)
const photo = ref('')

const loading = ref(false)
const error = ref('')
const success = ref('')

// redirection si déjà connecté
onMounted(async () => {
  if (typeof window !== 'undefined') {
    await import('jcb-upload')
  }
  if (process.client) {
    const stored = sessionStorage.getItem('pseudo_user')
    if (stored && stored !== 'null') {
      // déjà connecté -> redirection
      window.location.href = '/'
    }
  }

  const el = uploader.value

  // Événement : début d'upload
  el.addEventListener('upload-start', (e) => {
    console.log('📤 Start upload:', e.detail.file.name)
  })

  // Événement : upload d'un chunk
  el.addEventListener('upload-chunk', async (e) => {
    const { file, arrayBufferSlice } = e.detail

    try {
      const res = await app.service('file-upload').create({
        dirKey: 'uploads',
        filePath: file.name,
        arrayBuffer: arrayBufferSlice
      })

      console.log('Chunk envoyé pour', file.name)
      photo.value = res.fileName
    } catch (err) {
      console.error('Erreur upload chunk:', err)
    }
  })

  // Événement : fin d'upload
  el.addEventListener('upload-end', (e) => {
    console.log('✅ Upload terminé pour', e.detail.file.name)
  })

  // Événement : erreur d'upload
  el.addEventListener('upload-error', (e) => {
    console.error('❌ Upload error:', e.detail.errorCode)
  })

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
          <label for="photo" class="form-label">Photo</label>
          <jcb-upload id="upload" ref="uploader" multiple chunksize="32768" accept="application/pdf, image/*">
            Drag & drop files or click here.
          </jcb-upload>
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
