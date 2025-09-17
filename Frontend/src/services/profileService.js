import axios from "axios";

const API_URL =
  import.meta.env.MODE === "production"
    ? "https://nailandmetaverse.com:8000"
    : "http://localhost:8000"; // adjust port if your dev backend runs on 5000

// Get user profile (requires Bearer token)
export const getUserProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No auth token found");

    const res = await axios.get(`${API_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (err) {
    console.error("Error fetching profile:", err);
    return null;
  }
};

// Update profile
export const updateUserProfile = async (data) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No auth token found");

    const res = await axios.patch(`${API_URL}/api/auth/edit-profile`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (err) {
    console.error("Error updating profile:", err);
    return null;
  }
};
