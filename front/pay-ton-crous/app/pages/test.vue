<script setup>
import { ref } from "vue";
import { io } from "socket.io-client";
import expressXClient from "@jcbuisson/express-x-client";

const pseudo = ref("");
const email = ref("");
const photo = ref("");
const ecole = ref("");

const socket = io("http://localhost:8080", { transports: ["websocket"] });
const app = expressXClient(socket);

async function createUser() {
  try {
    const user = await app.service("user").create({
      pseudo: pseudo.value,
      email: email.value,
      photo: photo.value,
      ecole: ecole.value
    });
    console.log(user);
    alert(`Utilisateur ${user.pseudo} créé avec succès !`);
  } catch (err) {
    console.error(err);
    alert("Erreur lors de la création de l'utilisateur");
  }
}
</script>

<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card shadow-lg rounded-4">
          <div class="card-header text-center bg-white py-4">
            <h3>Inscription</h3>
            <small>Rejoins Pay7Crous aujourd'hui</small>
          </div>

          <div class="card-body p-4">
            <form @submit.prevent="createUser">
              <div class="mb-3">
                <label class="form-label">Pseudo</label>
                <input v-model="pseudo" type="text" class="form-control" placeholder="Ton pseudo" required>
              </div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="email" type="email" class="form-control" placeholder="Ton email" required>
              </div>

              <div class="mb-3">
                <label class="form-label">Photo URL</label>
                <input v-model="photo" type="text" class="form-control" placeholder="URL de ta photo">
              </div>

              <div class="mb-3">
                <label class="form-label">École</label>
                <input v-model="ecole" type="text" class="form-control" placeholder="Nom de ton école" required>
              </div>

              <div class="d-grid gap-2">
                <button type="submit" class="btn btn-dark btn-lg">Créer mon compte</button>
              </div>
            </form>
          </div>

          <div class="card-footer text-center text-muted">
            Déjà inscrit ? <a href="/login" class="text-decoration-none">Connecte-toi ici</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
body {
  background-color: #f8f9fa;
}

.card {
  border: none;
}

.btn-dark {
  background-color: #212529;
  border: none;
}
.btn-dark:hover {
  background-color: #343a40;
}
</style>
