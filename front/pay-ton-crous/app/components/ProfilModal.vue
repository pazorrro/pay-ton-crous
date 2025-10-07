<script setup>
import { ref, onMounted } from "vue";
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


const user = ref(null);
const error = ref("");
const success = ref("");
const loading = ref(true);

//recupérer pseudo de l'utilisateur connecté dans le cache sessionStorage
const pseudo = sessionStorage.getItem("pseudo_user");


async function getUser() {
  try {
    const data = await $app.service("user").findUnique({
      where: { pseudo: pseudo },
    });
    user.value = data;
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la récupération du profil";
  } finally {
    loading.value = false;
  }
}

async function updateUser() {
  error.value = "";
  success.value = "";
  try {
    const updated = await $app.service("user").update({
      pseudo: user.value.pseudo,
      email: user.value.email,
      photo: user.value.photo,
      ecole: user.value.ecole,
    });
    user.value = updated;
    success.value = "Profil mis à jour ✅";
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la mise à jour du profil";
  }
}

onMounted(() => {
  getUser();
});

function closeModal() {
  emit("close");
}
</script>

<template>
  <div class="modal fade show d-block" style="background: rgba(0,0,0,0.5);" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Modifier Profil</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>

        <div class="modal-body">
          <div v-if="loading" class="text-center">
            <div class="spinner-border"></div>
            <p>Patientez...</p>
          </div>

          <div v-else>
            <form @submit.prevent="updateUser">
              <div class="mb-3">
                <label class="form-label">Pseudo</label>
                <input v-model="user.pseudo" type="text" class="form-control" />
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="user.email" type="email" class="form-control" />
              </div>
              <div class="mb-3">
                <label class="form-label">Photo</label>
                <input v-model="user.photo" type="text" class="form-control" />
              </div>
              <div class="mb-3">
                <label class="form-label">École</label>
                <input v-model="user.ecole" type="text" class="form-control" />
              </div>
              <div v-if="error" class="alert alert-danger">{{ error }}</div>
              <div v-if="success" class="alert alert-success">{{ success }}</div>

              <button type="submit" class="btn btn-dark w-100">Enregistrer</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
