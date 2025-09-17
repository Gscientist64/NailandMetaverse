import React from "react";
import HomeLeftbar from "../homeLeftBar/HomeLeftbar";
import HomeRightBar from "../homeRightBar/HomeRightBar";
import PostCreationBox from "../sharedComponents/PostCreationBox";  // Assuming this component exists or will be created.
import "./homeWrapper.scss";

const HomeWrapper = ({ children }) => {
  return (
    <div className="home-wrapper">
      <HomeLeftbar />

      <div className="main-content">
        {/* Post Creation Box: Static */}
        <div className="post-creation-container">
          <PostCreationBox /> {/* This is the box where users can create posts */}
        </div>
        
        {children} {/* This will render the post feed section */}
      </div>

      <HomeRightBar />
    </div>
  );
};

export default HomeWrapper;
