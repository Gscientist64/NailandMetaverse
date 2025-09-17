import { useEffect, useState } from "react";
import PostNews from "../../../sharedComponents/postNews/PostNews";
import { PostContext } from "../../../context/PostContext";
import { getPosts } from "../../../api/posts";  // ✅ your API call

const ProfilePost = () => {
  const [userPost, setUserPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await getPosts(); // calls /api/posts/get-post
        const posts = res?.posts || [];
        setUserPost(posts);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setError("Could not load posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading posts…</div>;
  if (error) return <div style={{ color: "crimson" }}>{error}</div>;

  return (
    <PostContext.Provider value={userPost}>
      <PostNews />
    </PostContext.Provider>
  );
};

export default ProfilePost;
