// app.js
import { PrismaClient } from '@prisma/client'
import * as fs from "node:fs";
import express from 'express';
import {EXError, expressX} from '@jcbuisson/express-x';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const expressApp = express();
const app = expressX(expressApp);

const prisma = new PrismaClient()

// BASIC EXPRESS SETUP FIRST - BEFORE ANYTHING ELSE
expressApp.use(express.json());
expressApp.use(express.urlencoded({ extended: true }));


const uploadsPath = path.join(__dirname, 'uploads');

// Serve static files - THAT'S IT
app.use('/uploads', express.static(uploadsPath));


// gestion utilisateurs
app.createService("user", {
    findUnique: (args) => prisma.user.findUnique(args),
    create: (args) => prisma.user.create({ data: args }),
    update: (args) =>
        prisma.user.update({
            where: { pseudo: args.pseudo },
            data: args,
        }),
    delete: (args) =>
        prisma.user.delete({
            where: { id: args.id },
        }),
});

// gestion posts
app.createService("post", {
    findUnique: (args) => prisma.post.findUnique(args),
    findMany: () => prisma.post.findMany({}),
    create: (args) => prisma.post.create({ data: args }),
    update: (args) =>
        prisma.post.update({
            where: { id: args.id },
            data: args,
        }),
    delete: (args) =>
        prisma.post.delete({
            where: { id: args.id },
        }),
});

// gestion commentaires
app.createService("commentaire", {
    findUnique: (args) => prisma.commentaire.findUnique(args),
    findMany: () => prisma.commentaire.findMany({}),
    create: (args) => prisma.commentaire.create({ data: args }),
    update: (args) =>
        prisma.commentaire.update({
            where: { id: args.id },
            data: args,
        }),
    delete: (args) =>
        prisma.commentaire.delete({
            where: { id: args.id },
        }),
});

// gestion dislike
app.createService("dislike", {
    findMany: () => prisma.dislike.findMany({}),
    create: (args) => prisma.dislike.create({ data: args }),
      delete: (args) => {
    // On récupère le pseudo et l'id depuis l'objet envoyé par le front
    const userPseudo = args.author?.connect?.pseudo;
    const postId = args.post?.connect?.id;

    if (!userPseudo || !postId) {
      throw new Error("userPseudo ou postId manquant pour supprimer le dislike");
    }

    return prisma.dislike.delete({
      where: {
        postId_userId: {
          userId: userPseudo,
          postId: postId,
        },
      },
    });
  },

});

app.createService('file-upload', {
    // méthode appelée par le front : app.service('file-upload').create(data)
    async create(data) {
        console.log('data', data)

        try {
            // Dossier de base (chemin absolu recommandé)
            const baseDir = path.resolve('uploads')

            // Récupère l’extension du fichier (ex: ".png", ".jpg", ".pdf")
            const originalExt = path.extname(data.filePath) || ''

            // Génère un nom de fichier unique aléatoire (UUID-like)
            const uniqueName = crypto.randomUUID() + originalExt

            // Construit le chemin complet
            const uploadPath = path.join(baseDir, uniqueName)

            // Crée les dossiers si besoin
            fs.mkdirSync(path.dirname(uploadPath), { recursive: true })

            // Écrit le chunk (append)
            await fs.promises.appendFile(uploadPath, Buffer.from(data.arrayBuffer))

            console.log('✅ Chunk écrit:', uploadPath)

            // On renvoie le nom du fichier final pour que le front puisse le stocker en DB
            return { success: true, fileName: uniqueName }
        } catch (err) {
            console.error('Erreur upload :', err)
            throw new EXError('file-upload-error')
        }
    },
})




// publish
app.service('post').publish(async (post, context) => {
    console.log("on passe par ici")
   return ["post"] //channel names et ce chanel a la liste de ses observateurs
})

// dislike
app.service('dislike').publish(async (dislike, context) => {
    console.log("on passe dislike")
   return ["dislike"] //channel names et ce chanel a la liste de ses observateurs
})
// publish commentaire
app.service('commentaire').publish(async (commentaire, context) => {
    console.log("on passe par ici")
   return ["commentaire"]
})

app.addConnectListener((socket) => {
    // display yes
    console.log("on passe la")
    app.joinChannel("post", socket);
    app.joinChannel("dislike", socket);
    app.joinChannel("commentaire", socket);
});


// START SERVER
const PORT = 8080;
app.httpServer.listen(PORT, () => {
    console.log(`✅ Server listening at http://localhost:${PORT}`);
});