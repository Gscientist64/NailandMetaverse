// HomeProfile.jsx
import React from "react";
import "./homeProfile.scss";
import { useSelector } from "react-redux";

const HomeProfile = () => {
  const user = useSelector((state) => state.user);

  // Function to get initials
  const getInitials = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="home-profile">
      <div className="home-background">
        <div className="home-person">
          <div className="left">
            {user.userImage && user.userImage !== "/logo.png" ? (
              <img src={user.userImage} alt="Profile" />
            ) : (
              <div className="initials">{getInitials(user.userName)}</div>
            )}
          </div>
          <div className="right">
            <h5>{user.userName || "Nailand"}</h5>
            <p>{user.userEmail || "nailandofficial@gmail.com"}</p>
          </div>
        </div>

        <div className="home-group">
          <img src="group-recommendation.png" alt="Group recommendation" />
          <h5>Group recommendation</h5>
        </div>

        <div className="home-recommendation">
          <div className="home-people">
            <img src="group-meta.png" alt="Meta group" />
            <h6>Meta Discussion</h6>
            <button className="follow-btn">Follow</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeProfile;
