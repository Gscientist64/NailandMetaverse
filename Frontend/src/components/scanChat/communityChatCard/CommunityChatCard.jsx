import { useNavigate } from "react-router-dom";
import "./communityChatCard.scss";
import { MdOutlineArrowForward } from "react-icons/md";

const CommunityChatCard = () => {
  const navigate = useNavigate();
  return (
    <div className="community-chat-card">
      <div className="pc-top">
        <img src="/recommendation4.png" alt="" />
        <div className="user-info">
          <span className="name">Lets Game</span>
          <span className="email">Created: 28/06/2021</span>
        </div>
        <p className="desc">
          Believe in the universe where the elements are in alignment with your
          favour and watch yourself living your dream and exploiting the road of
          success.
        </p>
      </div>
      <div className="pc-bottom">
        <div className="follows">
          <div className="f-item">
            <span className="number">9k</span>
            <span className="text">Followers</span>
          </div>
          <div className="f-item">
            <span className="number">9k</span>
            <span className="text">Followings</span>
          </div>
          <div className="f-item">
            <span className="number">90k</span>
            <span className="text">Likes</span>
          </div>
        </div>
        <button onClick={() => navigate("/scan-chat/community/111")}>
          <span>Join now</span>
          <MdOutlineArrowForward />
        </button>
      </div>
    </div>
  );
};

export default CommunityChatCard;
