import ProfileRightBar from "../../profile/profileRightBar/ProfileRightBar";
import "./chatRight.scss";

const ChatRight = ({ type }) => {
  return (
    type === "profile" ? (
      <ProfileRightBar />
    ) : (
      <div className="chat-right">
        <div className="cr-wrapper">
          <div className="list-container">
            <span className="title">Suggested Groups</span>
            <div className="list">
              <span className="empty">No groups available</span>
            </div>
          </div>
          <div className="list-container">
            <span className="title">Your Created Groups</span>
            <div className="list">
              <span className="empty">No created groups yet</span>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ChatRight;
