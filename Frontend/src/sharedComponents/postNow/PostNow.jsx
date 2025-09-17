import React, { useEffect, useState } from 'react';
import "./postNow.scss";
import PostNews from '../postNews/PostNews';
import { PostContext } from '../../context/PostContext';

const PostNow = ({ onModalShow }) => {
  const [usrPost, setUsrPst] = useState([]); // empty array

  useEffect(() => {
    setUsrPst([]);
  }, []);

  return (
    <div className="post-now">
      <div className="post-background app-bg">
        <h5>Post Now</h5>
        <div className="post-write" onClick={onModalShow}>
          <div className="post-content">
            <div className="post-common">
              <img src="smile-emoji.png" alt="emoji" />
              <h6>Write something</h6>
            </div>
          </div>
        </div>
      </div>

      <div className="post-story app-bg">
        <PostContext.Provider value={usrPost}>
          {usrPost.length > 0 ? (
            <PostNews />
          ) : (
            <div className="no-posts-container">
              <p className="no-posts">No posts have been made yet.</p>
            </div>
          )}
        </PostContext.Provider>
      </div>
    </div>
  );
};

export default PostNow;
