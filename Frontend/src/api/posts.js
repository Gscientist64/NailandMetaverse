import { axiosInstance } from "./axiosInstance";

export const getPosts = async (page = 1, limit = 10) => {
  const res = await axiosInstance.get(`/posts/get-post?page=${page}&limit=${limit}`);
  return res?.data?.posts || [];
};

// Accept text-only or text + multiple images
export const createPost = async (text, images = []) => {
  const formData = new FormData();
  if (text) formData.append("post", text);
  // backend expects 'images' for multiple files
  if (Array.isArray(images)) {
    images.forEach((file) => {
      if (file) formData.append("images", file);
    });
  } else if (images) {
    formData.append("images", images);
  }

  const res = await axiosInstance.post("/posts/create", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  // Prefer returning the created post object
  return res?.data?.post || res?.data || null;
};
