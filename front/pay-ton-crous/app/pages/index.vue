<script setup>
// vérifier si l'utilisateur est connecté

if (process.client) {
  sessionStorage.setItem("pseudo_user", "pazorro");
  // Récupérer des données depuis sessionStorage
  var pseudo_user = sessionStorage.getItem("pseudo_user");
  if (pseudo_user == null) {
    // Rediriger vers la page de connexion si non connecté
    window.location.href = "/login";
  }
}
</script>

<template>

  <div class="container col-md-6">

    <Post />
    <Post />
    <Post />
    <Post />
    <Post />

  </div>

</template>