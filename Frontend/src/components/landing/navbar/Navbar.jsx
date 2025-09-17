// Navbar.jsx
import { useNavigate } from "react-router-dom";
import "./navbar.scss";
import { useDispatch, useSelector } from "react-redux";
import { modalClose, modalOpen } from "../../../redux/slices/ModalSlice";
import { useEffect, useState } from "react";
import { Paths } from "../../../utilities/path"; // use your defined routes

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const open = useSelector((state) => state.modal.modalState);
  const user = useSelector((state) => state.user); // assumes you have user slice
  const [activeBar, setActiveBar] = useState("");

  useEffect(() => {
    setActiveBar(open ? "active" : "");
  }, [open]);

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
    <div className="navbar">
      <div className="wrapper">
        {/* Left: Logo */}
        <div className="left" onClick={() => navigate(Paths.HOME)}>
          <img src="/logo.png" alt="Logo" className="logo" />
        </div>

        {/* Middle: Navigation Links */}
        <div className={`middle ${activeBar}`}>
          <span onClick={() => navigate(Paths.HOME)}>Home</span>
          <span onClick={() => navigate(Paths.CHAT_ROUTE)}>Chat</span>
          <span onClick={() => navigate(Paths.FEED)}>Feed</span>
        </div>

        {/* Right: User avatar + buttons */}
        <div className="right">
          {user?.userName ? (
            <div
              className="navbar-avatar"
              onClick={() => navigate(Paths.PROFILE)}
            >
              {user?.userImage && user.userImage !== "/logo.png" ? (
                <img src={user.userImage} alt="avatar" />
              ) : (
                <div className="initials">{getInitials(user.userName)}</div>
              )}
            </div>
          ) : (
            <>
              <button onClick={() => navigate("auth/login")}>Sign In</button>
              <button
                onClick={() => navigate("auth/register")}
                className="get-started"
              >
                Get Started
              </button>
            </>
          )}

          {/* Hamburger Menu for Mobile */}
          <div className="hamburger">
            {open ? (
              <span
                className="close"
                onClick={() => dispatch(modalClose(false))}
              >
                &times;
              </span>
            ) : (
              <span className="menu" onClick={() => dispatch(modalOpen(true))}>
                &#9776;
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
