<script setup>
import { ref } from "vue";
const { $socket, $app } = useNuxtApp();
const loading = ref(false);
const error = ref("");
const success = ref("");

// vérifier si l'utilisateur est connecté
if (process.client) {
  // Récupérer des données depuis sessionStorage
  var pseudo_user = sessionStorage.getItem("pseudo_user");
  if (pseudo_user == null) {
    // Rediriger vers la page de connexion si non connecté
    window.location.href = "/login";
  }
}

async function getManyPosts() {
  console.log("getManyPosts");
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    const DBPost = await $app.service("post").findMany();

    console.log("All Post créé :", DBPost);

  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la recup des posts ❌";
  } finally {
    loading.value = false;
  }
}
//WIP
onMounted(() => {
  getManyPosts();
  if ($socket) {
    $socket.on("post", () => {
      console.log("Socket connecté !");
      //getManyPosts();
    });
  } else {
    console.warn("Socket non disponible !");
  }
});

</script>

<template>

  <div class="container col-md-6">


  </div>

</template>