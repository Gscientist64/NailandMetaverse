import "./profileLeftBar.scss";
import React, { useEffect, useState, useRef } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { FaArrowRight, FaRegDotCircle } from "react-icons/fa";
import { BiStar } from "react-icons/bi";
import { profileData } from "../../../mockData";
import FollowersModal from "../../../sharedComponents/modals/followersModals/FollowersModal";
import { useDispatch, useSelector } from "react-redux";
import { modalClose, modalOpen } from "../../../redux/slices/ModalSlice";
import { getAuth } from "../../../api/requestHandler";
import { userSchema } from "../../../schemas/userSchema";

const ProfileLeftBar = () => {
  const [profile, setProfile] = useState({});
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Created community");
  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);
  const followersBtnRef = useRef();
  const isModalOpen = useSelector((state) => state.modal.modalState);
  const dispatch = useDispatch();
  const [user, setUser] = useState({ ...userSchema });

  useEffect(() => {
    setProfile(profileData);
    const user = getAuth("AUTH_DATA");
    setUser(user);
  }, []);

  const handleBtn = (name, path) => {
    setActiveTab(name);
    navigate(path);
  };

  return (
    <div className="profile-lbar">
      <div className="profile-wrapper">
        <div className="world">
          <Link className="link" to={"/profile/edit"}>
            Edit<FaArrowRight />
          </Link>
        </div>
        <div className="profile-section">
          <div className="profile-card">
            {user?.profile_picture ? (
              <img src={user.profile_picture} alt={user.full_name} className="profile-img" />
            ) : (
              <div className="profile-avatar">
                {user?.full_name
                  ? user.full_name.charAt(0).toUpperCase()
                  : user?.username?.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="profile-info">
              <h4>{user?.full_name}</h4>
              <p className="specialization">{user?.username}</p>
              <div className="follow">
                <div className="followers-wrapper">
                  <button
                    ref={followersBtnRef}
                    className="profile-follow-btn followers-btn"
                    onClick={() => {
                      setShowFollowers((prev) => !prev);
                      setShowFollowing(false);
                    }}
                  >
                    {profile.followers}
                  </button>

                  {showFollowers && (
                    <FollowersModal
                      show={showFollowers}
                      onClose={() => setShowFollowers(false)}
                      followers={profile.followersList}
                      anchorRef={followersBtnRef}
                      title="Followers"
                    />
                  )}

                  <button
                    className="profile-follow-btn"
                    onClick={() => {
                      dispatch(() => modalOpen(true));
                    }}
                  >
                    {profile.following}
                  </button>

                  {isModalOpen && (
                    <FollowersModal
                      onClose={() => dispatch(() => modalClose(false))}
                      followers={profile.followingList}
                      title="Following"
                    />
                  )}
                </div>
                <p>{profile.likes}</p>
              </div>
              <div className="tags">
                <span>{profile.tag_1}</span>
                <span>{profile.tag_2}</span>
                <span>{profile.tag_3}</span>
                <span>{profile.tag_4}</span>
                <span>{profile.tag_5}</span>
              </div>
            </div>
            <div className="style clipped"></div>
            <div className="quote-section">
              <p className="quote">{user?.bio}</p>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    <BiStar />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="profile-details">
            <div className="info">
              <div>
                <p>
                  <strong>
                    <span className="dot">
                      <FaRegDotCircle />
                    </span>
                    Education
                  </strong>
                </p>
                <p className="answer">{profile.education}</p>
              </div>
              <div>
                <p>
                  <strong>
                    <span className="dot">
                      <FaRegDotCircle />
                    </span>
                    Workspace
                  </strong>
                </p>
                <p className="answer">{profile.workspace}</p>
              </div>
              <div>
                <p>
                  <strong>
                    <span className="dot">
                      <FaRegDotCircle />
                    </span>
                    Relationship Status
                  </strong>
                </p>
                <p className="answer">{profile.relationship}</p>
              </div>
              <div>
                <p>
                  <strong>
                    <span className="dot">
                      <FaRegDotCircle />
                    </span>
                    Contact
                  </strong>
                </p>
                <p className="answer">{user?.email}</p>
              </div>
              <div>
                <p>
                  <strong>
                    <span className="dot">
                      <FaRegDotCircle />
                    </span>
                    Country
                  </strong>
                </p>
                <p className="answer">{user?.country}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Community section placeholder */}
      <div className="community-section">
        <p>No community tabs available.</p>
        <Outlet />
      </div>
    </div>
  );
};

export default ProfileLeftBar;
