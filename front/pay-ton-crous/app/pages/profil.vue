<script setup>
import { ref, onMounted } from "vue";
import { io } from "socket.io-client";
import expressXClient from "@jcbuisson/express-x-client/src";

const socket = io("http://localhost:8080", { transports: ["websocket"] });
const app = expressXClient(socket);

const user = ref(null);        // stocke l’utilisateur
const error = ref("");         // message d’erreur
const loading = ref(true);     // état de chargement
const success = ref("");       // message de succès

async function getUser() {
  try {
    const data = await app.service("user").findUnique({
      where: { id: 2 }, // ici on charge le user #2
    });
    user.value = data;
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la récupération de l'utilisateur";
  } finally {
    loading.value = false;
  }
}

async function updateUser() {
  error.value = "";
  success.value = "";
  try {
    const updated = await app.service("user").update({
      id: 2,
      pseudo: user.value.pseudo,
      email: user.value.email,
      photo: user.value.photo,
      ecole: user.value.ecole,
    });
    user.value = updated; // maj locale
    success.value = "Profil mis à jour avec succès ✅";
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la mise à jour de l'utilisateur";
  }
}

onMounted(() => {
  getUser();
});
</script>

<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow p-4" style="max-width: 500px; width: 100%;">
      <h3 class="text-center mb-4">Profil utilisateur</h3>

      <!-- Spinner de chargement -->
      <div v-if="loading" class="text-center">
        <div class="spinner-border text-dark" role="status"></div>
        <p class="mt-2">Patientez un peu...</p>
      </div>

      <!-- Message d'erreur -->
      <div v-else-if="error" class="alert alert-danger text-center">
        {{ error }}
      </div>

      <!-- Formulaire quand user est chargé -->
      <form v-else class="mt-3" @submit.prevent="updateUser">
        <div class="mb-3">
          <label class="form-label">Pseudo</label>
          <input v-model="user.pseudo" type="text" class="form-control" />
        </div>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="user.email" type="email" class="form-control" />
        </div>
        <div class="mb-3">
          <label class="form-label">Photo (URL)</label>
          <input v-model="user.photo" type="text" class="form-control" />
        </div>
        <div class="mb-3">
          <label class="form-label">École</label>
          <input v-model="user.ecole" type="text" class="form-control" />
        </div>

        <!-- Bouton -->
        <div class="text-center">
          <button type="submit" class="btn btn-dark w-100">Enregistrer</button>
        </div>

        <!-- Message succès -->
        <div v-if="success" class="alert alert-success mt-3 text-center">
          {{ success }}
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: 10px;
  background: white;
}
</style>
