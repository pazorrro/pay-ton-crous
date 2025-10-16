<script setup lang="ts">

</script>

<template>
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
            <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2" alt="avatar"
                 style="width:50px; height:50px; object-fit:cover;">
            <div>
              <span class="fw-bold">LaZoneDeN7</span><br>
              <small class="text-muted">Il y a 2h</small>
            </div>
          </div>

          <!-- Contenu du post -->
          <div class="p-3 flex-grow-1" style="overflow-y:auto;">
            <h5 class="fw-bold">SAH ?</h5>
            <p class="mb-4">
              Heuuuuuu première fois de ma vie que je mange bein à l'N7 OUUUUU ???
            </p>

            <!-- Actions -->
            <div class="d-flex justify-content-between text-muted border-top pt-2 mb-3">
              <button class="btn btn-sm btn-light"><i class="bi bi-hand-thumbs-down me-2"></i>45</button>
              <button class="btn btn-sm btn-light"><i class="bi bi-chat-dots me-2"></i>12 commentaires</button>
            </div>

            <!-- Section Commentaires -->
            <div class="border-top pt-2" style="max-height: 200px; overflow-y: auto;">
              <div class="d-flex mb-3">
                <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
                     style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                <div>
                  <span class="fw-bold">SATFFA7</span><br>
                  <small class="text-muted">Après a l'A7 c'est mieux</small>
                </div>
              </div>
              <div class="d-flex mb-3">
                <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
                     style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                <div>
                  <span class="fw-bold">JIJOUX</span><br>
                  <small class="text-muted">On mange quand des cajoux ? 🤔</small>
                </div>
              </div>
              <div class="d-flex mb-3">
                <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
                     style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                <div>
                  <span class="fw-bold">SATFFA7</span><br>
                  <small class="text-muted">Après a l'A7 c'est mieux</small>
                </div>
              </div>
              <div class="d-flex mb-3">
                <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
                     style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                <div>
                  <span class="fw-bold">JIJOUX</span><br>
                  <small class="text-muted">On mange quand des cajoux ? 🤔</small>
                </div>
              </div>
              <div class="d-flex mb-3">
                <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
                     style="width:35px; height:35px; object-fit:cover;" alt="avatar">
                <div>
                  <span class="fw-bold">SATFFA7</span><br>
                  <small class="text-muted">Après a l'A7 c'est mieux</small>
                </div>
              </div>
              <div class="d-flex mb-3">
                <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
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
            <img src="https://media.istockphoto.com/id/486869012/fr/photo/ch%C3%A8vre-est-%C3%A0-nous.jpg?s=612x612&w=0&k=20&c=F26PCPZiy1P3FLZS23GWhKcQ8Buqfx8StHYoX85hq-s=" class="rounded-circle me-2"
                 style="width:40px; height:40px; object-fit:cover;" alt="avatar">
            <input type="text" class="form-control rounded-pill" placeholder="Ajouter un commentaire...">
            <button class="btn btn-primary ms-2 rounded-pill">Envoyer</button>
          </div>
        </div>

      </div>
    </div>
  </div>

</template>

<style scoped>

</style>