<script setup>
import {ref, onMounted} from "vue";

const {$app} = useNuxtApp();

const loading = ref(true);
const error = ref("");
const success = ref("");
const dbPosts = ref([]); // Variable réactive pour stocker les posts
const commentaires = ref([]); // Variable réactive pour stocker les commentaires  
const dbDislike = ref([]); // Variable réactive pour stocker les posts
const pseudo_user = ref("");
const newCommentText = ref({});
const connected_user = ref(null);

// Vérifier si l'utilisateur est connecté
if (process.client) {
  const pseudo = sessionStorage.getItem("pseudo_user");
  if (!pseudo) {
    window.location.href = "/login";
  } else {
    pseudo_user.value = pseudo;
    try {
      const user = await $app.service("user").findUnique({
        where: { pseudo: pseudo },
      });
      connected_user.value = user;
    } catch (err) {
      console.error(err);
    }
  }
}


async function getManyPosts() {
  error.value = "";
  success.value = "";

  try {
    const res = await $app.service("post").findMany();
    const posts = await Promise.all(
        res.map(async (post) => {
          console.log(post);
          const userData = await $app.service("user").findUnique({
            where: { pseudo: post.authorPseudo },
          });

          return {
            ...post,
            photoAuthor: userData?.photo || null, // ajoute la photo au post
          };
        })
    );

    dbPosts.value = posts.reverse();

    console.log("Tous les posts récupérés :", dbPosts.value);
    loading.value = false;
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la récupération des posts ❌";
    loading.value = false;
  } finally {
    loading.value = false;
  }
}

async function getManyCommentaires() {
  error.value = "";
  success.value = "";

  try {
    const resC = await $app.service("commentaire").findMany();
    const commentairesAvecPhoto = await Promise.all(
        resC.map(async (commentaire) => {
          const userData = await $app.service("user").findUnique({
            where: { pseudo: commentaire.authorId },
          });

          return {
            ...commentaire,
            photoAuthor: userData?.photo || null, // ajoute la photo de l'auteur
          };
        })
    );
    console.log("Tous les commentaires récupérés :", resC);
    commentaires.value = commentairesAvecPhoto;
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la récupération des commentaires ❌";
    loading.value = false;
  } finally {
    loading.value = false;
  }
}


async function createCommentaire(postId) {
  error.value = "";
  success.value = "";
  loading.value = true;

  const texte = newCommentText.value[postId];
  if (!texte) return;

  try {
     const today = new Date();
    const dateString = today.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    // Création du commentaire
    const newComment = await $app.service("commentaire").create({
      texte,
      date: dateString, // <--- on ajoute la date ici
      author: { connect: { pseudo: pseudo_user.value } },
      post: { connect: { id: postId } },
    });
    
    // clean the input field
    newCommentText.value[postId] = "";

    

    success.value = "Commentaire ajouté avec succès ✅";

    // fermeture de la modal après 1.5s
    setTimeout(() => {
      closeModal();
    }, 1500);


  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la création du commentaire ❌";
  } finally {
    loading.value = false;
  }
}
async function getManyDislike() {
  error.value = "";
  success.value = "";

  try {
    const res = await $app.service("dislike").findMany();
    dbDislike.value = res; // On stocke la réponse dans la ref
    console.log("Tous les dislikes récupérés :", dbDislike.value);
    loading.value = false;
  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la récupération des dislikes ❌";
    loading.value = false;
  } finally {
    loading.value = false;
  }
}

async function addDislike(id) {
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    const newDislike = await $app.service("dislike").create({
      author: { connect: { pseudo: pseudo_user.value } },
      post: { connect: { id: id } }
    });

    success.value = "Dislike ajouté avec succès ✅";

  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de l'ajout du dislike ❌";
  } finally {
    loading.value = false;
  }
}
async function deleteDislike(id) {
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    console.log("Delete dislike for:", pseudo_user.value, id);
    console.log(dbDislike.value.filter(d => d.postId === id && d.userId === pseudo_user.value));
    const dislike = await $app.service("dislike").delete({
      author: { connect: { pseudo: pseudo_user.value} },
      post: { connect: { id: id } }
    });

    // Retirer du tableau local
    dbDislike.value = dbDislike.value.filter(
      d => !(d.postId === id && d.userId === pseudo_user.value)
    );

    success.value = "Dislike supprimé avec succès ✅";



  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la suppression du dislike ❌";
  } finally {
    loading.value = false;
  }
}



function handleNewPost(newPost) {
  console.log("📩 Nouveau post reçu via canal ou créé localement :", newPost);
}

onMounted(() => {
  $app.service('post').on('create', async (post) => {
    console.log("on recoit un post", post);

    try {
      const userData = await $app.service("user").findUnique({
        where: { pseudo: post.authorPseudo },
      });

      post.photoAuthor = userData?.photo || null;
    } catch (error) {
      console.error("Erreur lors de la récupération de l'auteur du post :", error);
      post.photoAuthor = null;
    }

    post.isNew = true;
    dbPosts.value.unshift(post);
  });

  $app.service('dislike').on('create', (dislike) => {
    console.log("on recoit un dislike", dislike);
    dbDislike.value.unshift(dislike);
  });

  $app.service('dislike').on('delete', (dislike) => {
    console.log("on recoit un didislike", dislike);
    getManyDislike();
  });

  $app.service('commentaire').on('create', async (commentaire) => {
    console.log("on recoit un commentaire", commentaire);

    try {
      const userData = await $app.service("user").findUnique({
        where: { pseudo: commentaire.authorId },
      });

      commentaire.photoAuthor = userData?.photo || null;
    } catch (error) {
      console.error("Erreur lors de la récupération de l'auteur du commentaire :", error);
      commentaire.photoAuthor = null;
    }

    commentaires.value.unshift(commentaire);
  });

  getManyPosts();
  getManyCommentaires();
  getManyDislike();

});

</script>

<template>
  <div class="container col-md-6 my-5">

    <!-- Indicateur de chargement -->
    <div v-if="loading" class="text-center my-3">Chargement...</div>

    <!-- Message d'erreur -->
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <!-- Liste des posts -->
    <div v-if="dbPosts.length">
      <div v-for="(value, index) in dbPosts" :key="index" class="card mb-3">

        <div class="container">
          <div class="card shadow-lg bg-white" :class="[{ 'new-post': value.isNew }]">
            <div v-if="value.isNew">
              <div class="alert alert-info text-center m-0 rounded-0">
                Nouveau post
              </div>
            </div>
            <div class="row g-0">

              <!-- Image à gauche -->
              <div class="col-md-5">
                <img :src="`http://localhost:8080/uploads/${value.photo}`"
                     class="img-fluid w-100 h-100 rounded-start"
                     style="object-fit: cover; height: 100%; min-height: 500px;"
                     alt="image post">
              </div>


              <!-- Contenu à droite -->
              <div class="col-md-7 d-flex flex-column">
                <!-- Header -->
                <div class="p-3 d-flex align-items-center border-bottom">
                  <img
                      :src="`http://localhost:8080/uploads/${value.photoAuthor}`"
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
                    {{ value.description }}
                  </p>

                  <!-- Actions -->
                   <!--v-if="dbDislike.length" -->
                  <div class="d-flex justify-content-between align-items-center text-muted border-top pt-2 mb-3">
  <!-- Bouton Dislike -->
  <button 
    class="btn btn-sm btn-light d-flex align-items-center"
    @click="dbDislike.filter(d => d.postId === value.id)
                      .some(d => d.userId === pseudo_user)
              ? deleteDislike(value.id)
              : addDislike(value.id)"
  >
    <i class="bi bi-hand-thumbs-down me-2"></i>
    <span>{{ dbDislike.filter(d => d.postId === value.id).length }}</span>
  </button>

  <!-- Compteur de commentaires, même format mais pas bouton -->
  <div 
    class="d-flex align-items-center px-3 py-1 rounded"
    style="border: 1px solid #dee2e6; background-color: transparent; font-size: 0.875rem;"
  >
    <i class="bi bi-chat-dots me-2"></i>
    <span>{{ commentaires.filter(c => c.postId === value.id).length }}</span>
  </div>
</div>


                  <!-- Section Commentaires -->
                  <div class="border-top pt-2" style="max-height: 200px; overflow-y: auto;">
                    <div v-for="comment in commentaires.filter(c => c.postId === value.id)" :key="comment.id" class="d-flex mb-2">
                      <img
                        :src="`http://localhost:8080/uploads/${comment.photoAuthor}`"
                        class="rounded-circle me-2"
                        style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                      <div>
                        <span class="fw-bold">{{ comment.authorId }}</span><br>
                        <small class="text-muted">{{ comment.texte }}</small>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Ajout commentaire -->
                 <form @submit.prevent="createCommentaire(value.id)" class="border-top p-3 d-flex">
            <img
                :src="`http://localhost:8080/uploads/${connected_user.photo}`"
              class="rounded-circle me-2"
              style="width:40px; height:40px; object-fit:cover;" alt="avatar">
            <input
              v-model="newCommentText[value.id]"
              type="text"
              class="form-control rounded-pill"
              placeholder="Ajouter un commentaire..." />
            <button type="submit" class="btn btn-primary ms-2 rounded-pill">Envoyer</button>
          </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Aucun post -->
    <div v-else-if="!loading && !error" class="text-center">
      Aucun post disponible.
    </div>

  </div>
</template>

<style scoped>

  .new-post {
    border: 2px solid lightblue !important;
  }

  .card{
    border : none;
  }
</style>