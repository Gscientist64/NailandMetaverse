// src/services/socket.js
import { io } from "socket.io-client";
import { getToken } from "../utilities/token";

const BASE = import.meta.env.VITE_SOCKET_SERVER_URL || window.location.origin;
const socketUrl = BASE.includes("localhost") ? `${BASE}/socket.io` : `${BASE.replace("http", "ws")}/socket.io`;

// Single socket instance, connecting to the /ws/chat namespace
export const socket = io(socketUrl, {
  path: "/socket.io",            // engine path (nginx proxies this)
  transports: ["websocket"],
  withCredentials: true,
  // In browsers, you cannot set custom headers; use `auth` for JWT
  auth: { token: getToken() || "" },
});

// If the user logs in/out after page load, refresh the token + reconnect
export function refreshSocketAuth() {
  socket.auth = { token: getToken() || "" };
  if (socket.connected) socket.disconnect();
  socket.connect();
}
