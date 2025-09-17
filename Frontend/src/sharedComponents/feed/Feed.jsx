import React, { useEffect, useState } from "react";
import { getPosts } from "../../api/posts";
import { socket } from "../../services/socket";
import "./feed.scss";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getPosts();
        setPosts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err?.response?.data?.error || err?.message || "Failed to load posts");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const onLocalPost = (e) => {
      if (e?.detail) setPosts((prev) => [e.detail, ...prev]);
    };
    window.addEventListener("post:created", onLocalPost);

    const onSockPost = (post) => {
      if (post) setPosts((prev) => [post, ...prev]);
    };
    try { socket?.on?.("post:new", onSockPost); } catch {}

    return () => {
      window.removeEventListener("post:created", onLocalPost);
      try { socket?.off?.("post:new", onSockPost); } catch {}
    };
  }, []);

  if (loading) return <div>Loading posts…</div>;
  if (error) return <div style={{ color: "crimson" }}>Error: {error}</div>;
  if (!posts.length) return <div>No posts yet.</div>;

  return (
    <div className="feed-container">
      {posts.map((post) => {
        const imgs = Array.isArray(post.images) ? post.images : [];
        const when = post.date_post_created
          ? new Date(post.date_post_created).toLocaleString()
          : "";
        return (
          <div key={post._id || post.post_id} className="post-item">
            <div className="feed-header">
              <div className="avatar">{post.username?.[0]?.toUpperCase()}</div>
              <div className="username">{post.username || "Unknown"}</div>
              <div className="timestamp">{when}</div>
            </div>
            <div className="feed-content">{post.post}</div>
            {imgs.length > 0 && (
              <div className="feed-images">
                {imgs.map((img, idx) => (
                  <img key={idx} src={img} alt={`post-${idx}`} />
                ))}
              </div>
            )}
            <div className="feed-actions">
              <button>Like</button>
              <button>Comment</button>
              <button>Share</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Feed;
