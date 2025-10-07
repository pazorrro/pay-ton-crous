<script setup>
import { ref } from "vue";
import { io } from "socket.io-client";
import expressXClient from "@jcbuisson/express-x-client/src";

const emit = defineEmits(["close"]);

//const socket = io("http://localhost:8080", { transports: ["websocket"] });
//const app = expressXClient(socket);

const { $socket, $app } = useNuxtApp();

onMounted(() => {
  if ($socket) {
    $socket.on("connect", () => {
      console.log("Socket connecté !");
    });
  } else {
    console.warn("Socket non disponible !");
  }
});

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

//recupérer pseudo de l'utilisateur connecté dans le cache sessionStorage
const pseudo = sessionStorage.getItem("pseudo");
const currentUserPseudo = pseudo;

async function createPost() {
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    const newPost = await $app.service("post").create({
      ...post.value,
      authorPseudo: currentUserPseudo,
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

function closeModal() {
  emit("close");
}
</script>

<template>
  <div class="modal fade show d-block" style="background: rgba(0,0,0,0.5);" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <!-- Header -->
        <div class="modal-header">
          <h5 class="modal-title">Ajouter un post</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>

        <!-- Body -->
        <div class="modal-body">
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

            <div v-if="error" class="alert alert-danger text-center">{{ error }}</div>
            <div v-if="success" class="alert alert-success text-center">{{ success }}</div>

            <div class="text-center">
              <button type="submit" class="btn btn-dark w-100" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                Publier
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  display: block;
}
.modal-content {
  border-radius: 10px;
}
</style>
