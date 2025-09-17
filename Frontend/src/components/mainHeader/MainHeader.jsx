// MainHeader.jsx
import "./mainHeader.scss";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const MainHeader = () => {
  const user = useSelector((state) => state.user);
  const chatCount = useSelector((state) => state.chat?.unreadCount ?? 0);
  const notifCount = useSelector((state) => state.notifications?.unreadCount ?? 0);

  // Function to get initials
  const getInitials = (name) => {
    if (!name) return "";
    return name
      .trim()
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="main-header">
      <div className="header-wrapper">
        {/* Left: Logo */}
        <div className="ph-left">
          <Link to="/home" className="logo">
            <img src="/logo.png" alt="Logo" />
          </Link>
        </div>

        {/* Middle: Scan */}
        <div className="ph-middle">
          <Link to="/scan-chat" className="scan-btn">
            <div className="scan">
              Scan to find friends or communities to connect with
            </div>
            <img src="/scan-logo.png" alt="Scan" />
          </Link>
        </div>

        {/* Right: Chat, Notifications, Profile */}
        <div className="ph-right">
          <div className="chat">
            <img src="/chat-logo.png" alt="Chat" />
            <span className="chat-count">{chatCount}</span>
          </div>
          <div className="notification">
            <img src="/notification-logo.png" alt="Notifications" />
            <span className="notif-count">{notifCount}</span>
          </div>
          <Link to="/profile">
            {user?.userImage && user.userImage !== "/logo.png" ? (
              <img src={user.userImage} alt="Profile" />
            ) : (
              <div className="initials">
                {getInitials(user?.userName) || ""}
              </div>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
