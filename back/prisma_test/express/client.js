import io from 'socket.io-client'
import expressXClient from '@jcbuisson/express-x-client'

const socket = io('http://localhost:8000', { transports: ["websocket"] })

const app = expressXClient(socket)


app.service('user').on('create', (user) => {
   console.log('User created', user)
})

app.service('post').on('create', (post) => {
   console.log('Post created', post)
})
//voir quand les autres envoient des taches
app.service('todo').on('create', (todo) => {
   console.log('Todo created', todo)
})


async function main() {
 /*
   const user = await app.service('user').create({
      data: {
         name: "Joe"
      }
   })
   await app.service('post').create({
      data: {
         authorId: user.id,
         text: "Post#1"
      }
   })
   await app.service('post').create({
      data: {
         authorId: user.id,
         text: "Post#2"
      }
   })
    */
   //publier une tache envoyer (le serveur enverra à tout les autres connectés sur le channel) 
   const todo = await app.service('todo').create({
      data: {
         label: "Todo#1"
      }
   })
   
   /*
   const joe = await app.service('user').findUnique({
      where: {
         id: user.id,
      },
      include: {
         posts: true,
      },
   })
   console.log('joe', joe)
*/
   const thetask = await app.service('todo').findUnique({
      where: {
         id: todo.id,
      },
   })

   console.log('tache', thetask)
}
main()