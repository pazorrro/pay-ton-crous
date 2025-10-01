// app.js
import { expressX } from '@jcbuisson/express-x'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// `app` is a regular express application, enhanced with express-x services and real-time features
const app = expressX()
/*
// create two CRUD database services with the Prisma methods: `create`, 'findUnique', etc.
app.createService('user', {
   findUnique: prisma.User.findUnique,
   create: prisma.User.create,
   update: prisma.User.update,
   delete: prisma.User.delete,
})
*/
app.createService('todo', {
   findUnique: prisma.Todo.findUnique,
   create: prisma.Todo.create,
   update: prisma.Todo.update,
   delete: prisma.Todo.delete,
})

// publish
app.service('todo').publish(async (user, context) => {
   return ['connected'] //channel names et ce chanel a la liste de ses observateurs
})

// subscribe
app.addConnectListener((socket) => {
   app.joinChannel('connected', socket)
})

app.httpServer.listen(8000, () => console.log(`App listening at http://localhost:8000`))