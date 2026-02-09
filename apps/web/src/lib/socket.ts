import { io } from "socket.io-client";

// Connect to /stock namespace
const URL = import.meta.env.PROD ? undefined : "http://localhost:3000/stock";

export const socket = io(URL, {
  autoConnect: false,
  path: "/socket.io", 
  // In development with proxy, we might connect to /socket.io relative path which proxies to backend
  // But since we use different namespace /stock, standard io(url) is safer.
  // Note: NestJS Gateway namespace is /stock. 
  // Socket.io client should connect to host/stock.
});
