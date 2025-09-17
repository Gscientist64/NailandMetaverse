import "./chatLeft.scss";
import PrivateChatCard from "../privateChatCard/PrivateChatCard";
import CommunityChatCard from "../communityChatCard/CommunityChatCard";
import { menuItems } from "../../../mockData";
import MenuItem from "../menuItem/MenuItem";
import { useEffect, useRef, useState } from "react";
import { getAuth } from "../../../api/requestHandler";
import { userSchema } from "../../../schemas/userSchema";

const ChatLeft = ({ type }) => {
  const [user, setUser] = useState({ ...userSchema });
  const [sidebarOpen, setSidebarOpen] = useState(false); 
  const sidebarRef = useRef(null);
  const hamburgerRef = useRef(null);

  useEffect(() => {
    const authUser = getAuth("AUTH_DATA");
    setUser(authUser);
  }, []);

  // Lock body scroll when sidebar is open (mobile)
  useEffect(() => {
    if (sidebarOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [sidebarOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Click outside to close (mobile)
  useEffect(() => {
    const handler = (e) => {
      if (!sidebarOpen) return;
      const side = sidebarRef.current;
      const btn = hamburgerRef.current;
      if (!side) return;
      const clickedInsideSidebar = side.contains(e.target);
      const clickedHamburger = btn?.contains(e.target);
      if (!clickedInsideSidebar && !clickedHamburger) {
        setSidebarOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [sidebarOpen]);

  // function to generate initials if no profile pic
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <>
      {/* Hamburger button (mobile only) */}
      <button
        ref={hamburgerRef}
        className="hamburger-btn"
        onClick={() => setSidebarOpen((s) => !s)}
        aria-controls="mobile-sidebar"
        aria-expanded={sidebarOpen ? "true" : "false"}
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
      >
        ☰
      </button>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-sidebar"
        ref={sidebarRef}
        className={`chat-left ${sidebarOpen ? "active" : ""}`}
        role="complementary"
        aria-label="Sidebar"
      >
        <div className="cl-wrapper">
          <div className="cl-content">
            {menuItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                onClick={() => setSidebarOpen(false)}
              />
            ))}
            <hr />
            <div className="user-details">
              {user?.profile_pic ? (
                <img src={user.profile_pic} alt={user.full_name} />
              ) : (
                <div className="avatar-fallback">{getInitials(user?.full_name)}</div>
              )}
              <div className="texts">
                <span className="name">{user?.full_name}</span>
                <span className="skill">@{user?.username}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatLeft;
