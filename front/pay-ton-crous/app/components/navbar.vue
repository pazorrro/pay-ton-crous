<script setup> 
import {ref, onMounted} from "vue";
import ProfilModal from "./ProfilModal.vue";
import PostAddModal from "./PostModal.vue";
const {$app} = useNuxtApp();

const showProfil = ref(false);
const showPostAdd = ref(false);
const loading = ref(true);
const user = ref(null);

function openProfil() {
  showProfil.value = true;
}

function openAddPost() {
  showPostAdd.value = true;
}

const connected = ref(false);

// Vérifier côté client
onMounted(async () => {
  const pseudo_user = sessionStorage.getItem("pseudo_user");
  if (pseudo_user) {
    connected.value = true;

    try {
      // on utilise await pour récupérer correctement les données
      const data = await $app.service("user").findUnique({
        where: { pseudo: pseudo_user }, // <- pseudo_user depuis la session
      });
      user.value = data;
    } catch (err) {
      console.error(err);
      error.value = "Erreur lors de la récupération du profil";
    } finally {
      loading.value = false;
    }
  } else {
    loading.value = false;
  }
});



// Déconnexion
function logout() {
  sessionStorage.removeItem("pseudo_user"); 
  connected.value = false;
  window.location.href = "/login"; // redirection vers page login
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top border-bottom">
    <div class="container-fluid">

      <!-- Brand -->
      <a class="navbar-brand fw-bold text-dark" href="/">Pay7Crous</a>

      <!-- Hamburger (mobile) -->
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarRight"
              aria-controls="navbarRight" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="d-none d-lg-block mx-auto">
        <span class="fw-semibold text-muted">balance ton crous !</span>
      </div>

      <!-- Menu -->
      <div class="collapse navbar-collapse justify-content-end" id="navbarRight">
        <ul class="navbar-nav align-items-center gap-3">

          <li class="nav-item d-lg-none">
            <span class="nav-link text-muted">balance ton crous !</span>
          </li>

          <!-- Si connecté -->
          <template v-if="connected">
            
            <!-- Ajouter un post -->
            <li class="nav-item">
              <button class="btn btn-success" @click="openAddPost">
                + Ajouter un post
              </button>
            </li>

            <!-- Profil -->
            <li class="nav-item" v-if="user">
              <button @click="openProfil" class="btn p-0 d-flex align-items-center">
                <img
                    :src="`http://localhost:8080/uploads/${user.photo}`"
                    class="rounded-circle border"
                    style="width:40px; height:40px; object-fit:cover;"
                    :alt="user.pseudo || 'profil'"
                />
              </button>
            </li>


           <!-- Déconnexion -->
          <li class="nav-item">
            <button class="btn btn-outline-danger d-flex align-items-center" @click="logout" title="Déconnexion">
              <i class="bi bi-box-arrow-right"></i>
            </button>
          </li>

          </template>
        </ul>
      </div>
    </div>

    <!-- Modals -->
    <ProfilModal v-if="showProfil" @close="showProfil = false"/>
    <PostAddModal v-if="showPostAdd" @close="showPostAdd = false"/>
  </nav>
</template>
