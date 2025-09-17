import { useNavigate } from "react-router-dom";
import "./privateChatCard.scss";
import { MdOutlineArrowForward } from "react-icons/md";

const tags = ["art", "tech", "gaming", "music", "photography"];

const PrivateChatCard = () => {
  const navigate = useNavigate();

  return (
    <div className="private-chat-card">
      <div className="pc-top">
        <img src="/online5.png" alt="" />
        <div className="user-info">
          <span className="name">Raphael Stone</span>
          <span className="email">nailandofficial@gmail.com</span>
        </div>
        <div className="location">
          <img src="/s-icon1.png" alt="" />
          <span>Lives in Lagos, Nigeria</span>
        </div>
      </div>
      <div className="pc-bottom">
        <div className="tags">
          {tags.map((t) => (
            <span className="tag" key={t}>
              #{t}
            </span>
          ))}
        </div>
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
        <button onClick={() => navigate("/scan-chat/private/111")}>
          <span>Chat now</span>
          <MdOutlineArrowForward />
        </button>
      </div>
    </div>
  );
};

export default PrivateChatCard;
