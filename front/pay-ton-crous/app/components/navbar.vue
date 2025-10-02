<script setup lang="ts">

</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top border-bottom">
    <div class="container-fluid">

      <!-- Brand -->
      <a class="navbar-brand fw-bold text-dark" href="/">Pay7Crous</a>

      <!-- Hamburger (mobile) -->
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarRight" aria-controls="navbarRight" aria-expanded="false" aria-label="Toggle navigation">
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
          <li class="nav-item">
            <a href="/ajout-post" class="btn d-flex align-items-center">
              <i class="bi bi-plus-lg me-2"></i> Ajouter un post
            </a>
          </li>

          <!-- Profil -->
          <li class="nav-item">
            <a href="/profil" class="d-flex align-items-center">
              <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s="
                   class="rounded-circle border"
                   style="width:40px; height:40px; object-fit:cover;"
                   alt="profil">
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>

</template>

<style scoped>

</style>