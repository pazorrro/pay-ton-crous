import { io } from "socket.io-client";
import expressXClient from "@jcbuisson/express-x-client/src";

let socket;
let app;

export default defineNuxtPlugin(() => {
  // Empêche la création multiple
  if (!socket) {
    socket = io("http://localhost:8080", {
      transports: ["websocket"],
    });
    app = expressXClient(socket);
    console.log("Nouvelle connexion socket établie");
  } else {
    console.log("Réutilisation de la connexion socket existante");
  }

  return {
    provide: {
      socket,
      app,
    },
  };
});
