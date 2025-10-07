<script setup> 
import {ref, onMounted} from "vue";
import ProfilModal from "./ProfilModal.vue";
import PostAddModal from "./PostModal.vue"; 

const showProfil = ref(false);
const showPostAdd = ref(false);

function openProfil() {
  showProfil.value = true;
}

function openAddPost() {
  showPostAdd.value = true;
}

const connected = ref(false);

// Vérifier côté client
onMounted(() => {
  const pseudo_user = sessionStorage.getItem("pseudo_user");
  if (pseudo_user) {
    connected.value = true;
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
            <li class="nav-item">
              <button @click="openProfil" class="btn p-0 d-flex align-items-center">
                <img
                  src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                  class="rounded-circle border"
                  style="width:40px; height:40px; object-fit:cover;"
                  alt="profil">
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
