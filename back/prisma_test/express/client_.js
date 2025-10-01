// client.js
import io from 'socket.io-client'
import expressXClient from '@jcbuisson/express-x-client'

const socket = io('http://localhost:8000')

const app = expressXClient(socket)

async function main() {
   const joe = await app.service('user').create({
      data: {
         name: "Joe"
      }
   })
   console.log('joe', joe)
   process.exit(0)
}
main()