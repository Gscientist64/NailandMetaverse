// utils/authHelpers.js
export const loadUserFromStorage = () => {
  try {
    const user = JSON.parse(localStorage.getItem("USER_AUTH")) || null;
    const token = localStorage.getItem("USER_TOKEN") || null;
    return { user, token };
  } catch {
    return { user: null, token: null };
  }
};
