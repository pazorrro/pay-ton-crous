<script setup>
import { ref } from "vue";

const emit = defineEmits(["close"]);
const uploader = ref(null)
const photo = ref('')


const { $socket, $app } = useNuxtApp();

onMounted(() => {
  if ($socket) {
    $socket.on("connect", () => {
      console.log("Socket connecté !");
    });
  } else {
    console.warn("Socket non disponible !");
  }

  if (typeof window !== 'undefined') {
    import('jcb-upload')
  }

  const el = uploader.value

  // Événement : début d'upload
  el.addEventListener('upload-start', (e) => {
    console.log('📤 Start upload:', e.detail.file.name)
  })

  // Événement : upload d'un chunk
  el.addEventListener('upload-chunk', async (e) => {
    const { file, arrayBufferSlice } = e.detail

    try {
      const res = await $app.service('file-upload').create({
        dirKey: 'uploads',
        filePath: file.name,
        arrayBuffer: arrayBufferSlice
      })

      console.log('Chunk envoyé pour', file.name)
      photo.value = res.fileName
    } catch (err) {
      console.error('Erreur upload chunk:', err)
    }
  })

  // Événement : fin d'upload
  el.addEventListener('upload-end', (e) => {
    console.log('✅ Upload terminé pour', e.detail.file.name)
  })

  // Événement : erreur d'upload
  el.addEventListener('upload-error', (e) => {
    console.error('❌ Upload error:', e.detail.errorCode)
  })


});

// Données du formulaire
const post = ref({
  titre: "",
  description: "",
  crous: "",
  photo: "",
  date: "",
});

// État UI
const loading = ref(false);
const error = ref("");
const success = ref("");

//recupérer pseudo de l'utilisateur connecté dans le cache sessionStorage
const pseudo = sessionStorage.getItem("pseudo_user");



async function createPost() {
  error.value = "";
  success.value = "";
  loading.value = true;

  try {
    const newPost = await $app.service("post").create({
      ...post.value,
      authorPseudo: pseudo,
      photo: photo.value,
    });

    success.value = "Post ajouté avec succès ✅";

    // fermeture de la modal après 1.5s
    setTimeout(() => {
      closeModal();
    }, 1500);


  } catch (err) {
    console.error(err);
    error.value = "Erreur lors de la création du post ❌";
  } finally {
    loading.value = false;
  }
}

function closeModal() {
  emit("close");
}
</script>

<template>
  <div class="modal fade show d-block" style="background: rgba(0,0,0,0.5);" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content" v-if="!success">
        <!-- Header -->
        <div class="modal-header">
          <h5 class="modal-title">Ajouter un post</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>

        <!-- Body -->
        <div class="modal-body">
          <form @submit.prevent="createPost">
            <div class="mb-3">
              <label class="form-label">Titre</label>
              <input v-model="post.titre" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Description</label>
              <textarea v-model="post.description" class="form-control" rows="3" required></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label">Crous</label>
              <input v-model="post.crous" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Photo (URL)</label>
              <jcb-upload id="upload" ref="uploader" multiple chunksize="32768" accept="application/pdf, image/*">
                Drag & drop files or click here.
              </jcb-upload>
            </div>

            <div class="mb-3">
              <label class="form-label">Date</label>
              <input v-model="post.date" type="date" class="form-control" required />
            </div>

            <div v-if="error" class="alert alert-danger text-center">{{ error }}</div>

            <div class="text-center">
              <button type="submit" class="btn btn-dark w-100" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                Publier
              </button>
            </div>
          </form>
        </div>
      </div>
      <div v-if="success" class="alert alert-success text-center">{{ success }}</div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  display: block;
}
.modal-content {
  border-radius: 3px;
}
</style>
