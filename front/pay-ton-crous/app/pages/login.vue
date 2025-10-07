<script setup>
//import { io } from "socket.io-client";
//import expressXClient from "@jcbuisson/express-x-client/src";

//const socket = io("http://localhost:8080", { transports: ["websocket"] });
//const app = expressXClient(socket);

const { $socket, $app } = useNuxtApp();

import { ref } from 'vue'
import { onMounted } from 'vue'

const pseudo = ref('')
const password = ref('')
const error = ref('')
const success = ref('')
const loading = ref(false)


onMounted(async () => {
  if ($socket) {
    $socket.on("connect", () => {
      console.log("Socket connecté !");
    });
  } else {
    console.warn("Socket non disponible !");
  }

  //redondante, mais permet de vérifier la session à chaque fois que l'utilisateur arrive sur la page
  if (process.client) {
    const storedPseudo = sessionStorage.getItem("pseudo_user");
    if (storedPseudo && storedPseudo !== "null") {
      try {
        const pseudo_db = await $app.service("user").findUnique({
          where: { pseudo: storedPseudo },
        });
        if (pseudo_db) {
          window.location.href = "/";
        }
      } catch (err) {
        console.warn("Erreur lors de la vérification de session :", err);
      }
    }
  }
});

async function handleLogin(){
  error.value = "";
  success.value = "";
  loading.value = true;

  if (!sessionStorage.getItem("pseudo_user")) {
    sessionStorage.setItem("pseudo_user", "null");
  }

  try {
    const pseudo_db = await $app.service("user").findUnique({
        where: { pseudo: pseudo.value }
    });
    // Vérification du mot de passe avec celui stocké dans la base de données
    if (pseudo_db.mdp !== password.value) {
      error.value = "Mot de passe incorrect ❌";
      loading.value = false;
      return;
    }

    success.value = "Connexion réussie ✅";
    sessionStorage.setItem("pseudo_user", pseudo.value);
    window.location.href = "/"; // Redirection vers la page d'accueil

  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la connexion";
  } finally {
    loading.value = false;
  }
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
        <label for="pseudo" class="form-label">Pseudo</label>
        <input
            id="pseudo"
            v-model="pseudo"
            type="text"
            class="form-control form-control-lg"
            placeholder="Entre ton pseudo"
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
        
        <div v-if="error" class="alert alert-danger" role="alert">
          {{ error }}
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
