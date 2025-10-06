<script setup>
// vérifier si l'utilisateur est connecté
if (process.client) {
  // Récupérer des données depuis sessionStorage
  var id_user = sessionStorage.getItem("id_user");
  if (id_user == null) {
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