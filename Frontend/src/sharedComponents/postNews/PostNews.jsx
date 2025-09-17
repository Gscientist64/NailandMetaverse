import React, { useState, useContext } from "react";
import "./postNews.scss";
import EmojiPicker from "emoji-picker-react";
import { PostContext } from "../../context/PostContext";

const PostNews = () => {
  const [emojiClicked, setEmojiClicked] = useState(false);
  const [inputString, setInputString] = useState("");
  const postContextData = useContext(PostContext);

  const handleEmojiClicked = (emojiObject) => {
    setInputString(inputString + emojiObject?.emoji);
    setEmojiClicked(false);
  };

  return (
    <div className="post-news-wrapper">
      {/* Write something input box */}
      <div className="post-input-box">
        <textarea
          type="text"
          placeholder="Write something..."
          value={inputString}
          onChange={(e) => setInputString(e.target.value)}
        />
        <div
          className="smile"
          onClick={() => setEmojiClicked(!emojiClicked)}
        >
          <img src="smile-emoji.png" alt="emoji" />
          {emojiClicked && (
            <EmojiPicker theme="dark" onEmojiClick={handleEmojiClicked} />
          )}
        </div>
      </div>

      {/* Posts list */}
      {postContextData && postContextData.length > 0 ? (
        postContextData.map((post, index) => (
          <div key={index} className="post-item">
            <div className="post-profile">
              <div className="person">
                {post.userImage ? (
                  <img src={post.userImage} alt="" />
                ) : (
                  <div className="avatar">
                    {post.userName?.split(" ").map(n => n[0]).join("")}
                  </div>
                )}
                <div className="details">
                  <span>{post.userName}</span>
                  <p>{post.lastSeen}</p>
                </div>
              </div>
            </div>
            <div className="post-content">
              <p>{post.postContent}</p>
              {post.postHashTags?.map((tag, i) => (
                <h6 key={i}>{tag}</h6>
              ))}
            </div>
          </div>
        ))
      ) : (
        <p className="no-posts">No posts have been made yet.</p>
      )}
    </div>
  );
};

export default PostNews;
