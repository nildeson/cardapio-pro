import { io } from "socket.io-client";

const socket = io("http://192.168.100.29:3001", {
  transports: ["websocket"],
});

export default socket;