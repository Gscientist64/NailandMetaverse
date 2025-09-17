
import axios from "axios";
import { getToken } from "../utilities/token";

const BASE = import.meta.env.VITE_API_BASE_URL || "/api";

export async function fetchUsers() {
  const res = await axios.get(`${BASE}/chat/users`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data.users || [];
}

export async function fetchMessages(peerId, limit=20, before=null) {
  const params = new URLSearchParams({ peer_id: peerId, limit });
  if (before) params.set("before", before);
  const res = await axios.get(`${BASE}/chat/messages?${params}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data;
}

export async function sendText(peerId, text) {
  const res = await axios.post(`${BASE}/chat/send`, { peer_id: peerId, text }, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data.message;
}

export async function sendFile(peerId, file) {
  const form = new FormData();
  form.append("peer_id", peerId);
  form.append("file", file);
  const res = await axios.post(`${BASE}/chat/send`, form, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data.message;
}
