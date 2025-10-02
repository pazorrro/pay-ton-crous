<script setup>
import { ref } from "vue";
import { io } from "socket.io-client";
import expressXClient from "@jcbuisson/express-x-client/src";

const socket = io("http://localhost:8080", { transports: ["websocket"] });
const app = expressXClient(socket);

// Données du formulaire
const post = ref({
  titre: "",
  description: "",
  crous: "",
  photo: "",
  date: "",
});

// État UI
const loading = ref(false);
const error = ref("");
const success = ref("");

// Simule un utilisateur connecté (à remplacer par le vrai id du user connecté)
const currentUserId = 2;

async function createPost() {
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    const newPost = await app.service("post").create({
      ...post.value,
      authorId: currentUserId,
    });

    success.value = "Post ajouté avec succès ✅";
    console.log("Post créé :", newPost);

    // Reset du formulaire
    post.value = { titre: "", description: "", crous: "", photo: "", date: "" };
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la création du post ❌";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow p-4" style="max-width: 600px; width: 100%;">
      <h3 class="text-center mb-4">Balance ton crous</h3>

      <!-- Formulaire -->
      <form @submit.prevent="createPost">
        <div class="mb-3">
          <label class="form-label">Titre</label>
          <input v-model="post.titre" type="text" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Description</label>
          <textarea v-model="post.description" class="form-control" rows="3" required></textarea>
        </div>

        <div class="mb-3">
          <label class="form-label">Crous</label>
          <input v-model="post.crous" type="text" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Photo (URL)</label>
          <input v-model="post.photo" type="text" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Date</label>
          <input v-model="post.date" type="date" class="form-control" required />
        </div>

        <div class="text-center">
          <button type="submit" class="btn btn-dark w-100" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            Publier
          </button>
        </div>
      </form>

      <!-- Messages -->
      <div v-if="error" class="alert alert-danger mt-3 text-center">{{ error }}</div>
      <div v-if="success" class="alert alert-success mt-3 text-center">{{ success }}</div>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: 10px;
  background: white;
}
</style>
