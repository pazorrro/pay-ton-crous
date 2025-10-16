<script setup>
import {ref, onMounted} from "vue";

const {$socket, $app} = useNuxtApp();

const loading = ref(false);
const error = ref("");
const success = ref("");
const dbPosts = ref([]); // Variable réactive pour stocker les posts

// Vérifier si l'utilisateur est connecté
if (process.client) {
  const pseudo_user = sessionStorage.getItem("pseudo_user");
  if (!pseudo_user) {
    window.location.href = "/login";
  }
}

async function getManyPosts() {
  console.log("getManyPosts");
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    const res = await $app.service("post").findMany();
    dbPosts.value = res; // On stocke la réponse dans la ref
    console.log("Tous les posts récupérés :", dbPosts.value);
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la récupération des posts ❌";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  getManyPosts(); // Appel direct, pas besoin d’assigner le résultat
});
</script>

<template>
  <div class="container col-md-6">

    <!-- Indicateur de chargement -->
    <div v-if="loading" class="text-center my-3">Chargement...</div>

    <!-- Message d'erreur -->
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <!-- Liste des posts -->
    <div v-if="dbPosts.length">
      <div v-for="(value, index) in dbPosts" :key="index" class="card mb-3">


        <div class="container my-4">
          <div class="card shadow-sm border-light bg-white">
            <div class="row g-0">

              <!-- Image à gauche -->
              <div class="col-md-5">
                <img src="https://resto.zepros.fr/sites/default/files/migrate_import/file_image1643890449957.jpeg"
                     class="img-fluid w-100 h-100 rounded-start"
                     style="object-fit: cover; height: 100%; min-height: 500px;"
                     alt="image post">
              </div>


              <!-- Contenu à droite -->
              <div class="col-md-7 d-flex flex-column">
                <!-- Header -->
                <div class="p-3 d-flex align-items-center border-bottom">
                  <img
                      src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                      class="rounded-circle me-2" alt="avatar"
                      style="width:50px; height:50px; object-fit:cover;">
                  <div>
                    <span class="fw-bold">{{ value.authorPseudo }}</span><br>
                    <small class="text-muted">{{ value.date }}</small>
                  </div>
                </div>

                <!-- Contenu du post -->
                <div class="p-3 flex-grow-1" style="overflow-y:auto;">
                  <h5 class="fw-bold">{{ value.titre }}</h5>
                  <p class="mb-4">
                    >{{ value.description }}
                  </p>

                  <!-- Actions -->
                  <div v-if="value.dislike" class="d-flex justify-content-between text-muted border-top pt-2 mb-3">
                    <button class="btn btn-sm btn-light"><i
                        class="bi bi-hand-thumbs-down me-2"></i>>{{ value.dislike.length }}
                    </button>
                    <button class="btn btn-sm btn-light"><i class="bi bi-chat-dots me-2"></i>>{{ value.commentaire }}
                    </button>
                  </div>

                  <!-- Section Commentaires -->
                  <div class="border-top pt-2" style="max-height: 200px; overflow-y: auto;">
                    <div class="d-flex mb-3">
                      <img
                          src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                          class="rounded-circle me-2"
                          style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">SATFFA7</span><br>
                        <small class="text-muted">Après a l'A7 c'est mieux</small>
                      </div>
                    </div>
                    <div class="d-flex mb-3">
                      <img
                          src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                          class="rounded-circle me-2"
                          style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">JIJOUX</span><br>
                        <small class="text-muted">On mange quand des cajoux ? 🤔</small>
                      </div>
                    </div>
                    <div class="d-flex mb-3">
                      <img
                          src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                          class="rounded-circle me-2"
                          style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">SATFFA7</span><br>
                        <small class="text-muted">Après a l'A7 c'est mieux</small>
                      </div>
                    </div>
                    <div class="d-flex mb-3">
                      <img
                          src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                          class="rounded-circle me-2"
                          style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">JIJOUX</span><br>
                        <small class="text-muted">On mange quand des cajoux ? 🤔</small>
                      </div>
                    </div>
                    <div class="d-flex mb-3">
                      <img
                          src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                          class="rounded-circle me-2"
                          style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">SATFFA7</span><br>
                        <small class="text-muted">Après a l'A7 c'est mieux</small>
                      </div>
                    </div>
                    <div class="d-flex mb-3">
                      <img
                          src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                          class="rounded-circle me-2"
                          style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">JIJOUX</span><br>
                        <small class="text-muted">On mange quand des cajoux ? 🤔</small>
                      </div>
                    </div>

                  </div>
                </div>

                <!-- Ajout commentaire -->
                <div class="border-top p-3 d-flex">
                  <img
                      src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                      class="rounded-circle me-2"
                      style="width:40px; height:40px; object-fit:cover;" alt="avatar">
                  <input type="text" class="form-control rounded-pill" placeholder="Ajouter un commentaire...">
                  <button class="btn btn-primary ms-2 rounded-pill">Envoyer</button>
                </div>
              </div>

            </div>
          </div>
        </div>


        <div class="card-body">
          <h5 class="card-title">{{ value.titre }}</h5>
          <h6 class="card-subtitle mb-2 text-muted">
            Par {{ value.authorPseudo }} le {{ new Date(value.date).toLocaleDateString() }}
          </h6>
          <p class="card-text">{{ value.description }}</p>
          <p class="card-text"><small class="text-muted">Crous: {{ value.crous }}</small></p>
        </div>
      </div>
    </div>

    <!-- Aucun post -->
    <div v-else-if="!loading && !error" class="text-center">
      Aucun post disponible.
    </div>

  </div>
</template>
