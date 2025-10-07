<script setup>
import {ref} from "vue";
import ProfilModal from "./ProfilModal.vue";
import PostAddModal from "./PostModal.vue"; // Correct import

const showProfil = ref(false);
const showPostAdd = ref(false);

function openProfil() {
  showProfil.value = true;
}

function openAddPost() {
  showPostAdd.value = true;
}


const connected = ref(false);
if (process.client) {
  // Récupérer des données depuis sessionStorage
  var pseudo_user = sessionStorage.getItem("pseudo_user");
  if (pseudo_user !== null) {
    connected.value = true;
  }
}
console.log(connected.value);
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

          <!-- Ajouter un post -->

          <div v-if="connected">

            <li class="nav-item">
              <button @click="openAddPost">
                + Ajouter un post
              </button>
            </li>

            <!-- Profil -->
            <li class="nav-item">
              <button @click="openProfil" class="d-flex align-items-center">
                <img
                    src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                    class="rounded-circle border"
                    style="width:40px; height:40px; object-fit:cover;"
                    alt="profil">
              </button>
            </li>
          </div>
        </ul>
      </div>
    </div>

    <!-- Modals -->
    <ProfilModal v-if="showProfil" @close="showProfil = false"/>
    <PostAddModal v-if="showPostAdd" @close="showPostAdd = false"/>
  </nav>
</template>

<style scoped>
</style>
