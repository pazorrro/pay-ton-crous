// app.js
import { expressX } from '@jcbuisson/express-x'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// `app` is a regular express application, enhanced with express-x services and real-time features
const app = expressX()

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


app.httpServer.listen(8080, () => console.log(`App listening at http://localhost:8080`))