// import {
//   FaUser,
//   FaWallet,
//   FaTasks,
//   FaCogs,
//   FaShieldAlt,
//   FaLock,
//   FaBell,
//   FaGlobe,
//   FaTimes,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
import ProfileLeftBar from "../../components/profile/profileLeftBar/ProfileLeftBar";
import ProfileRightBar from "../../components/profile/profileRightBar/ProfileRightBar";
import ChatWrapper from "../../components/scanChat/chatWrapper/ChatWrapper";
import "./profile.scss";
import { useSelector } from "react-redux";

// import profileImg from "/person-logo.png";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <ChatWrapper type="profile">
      <div className="profile">
        <div>
          <ProfileLeftBar user={user} />
        </div>
      </div>
    </ChatWrapper>
  );
};

export default Profile;

// const navigate = useNavigate();

//   const menu = [
//     { icon: <FaUser />, label: "My Profile" },
//     { icon: <FaWallet />, label: "My wallet" },
//     { icon: <FaTasks />, label: "Nailtask" },
//     { spacer: true },
//     { icon: <FaCogs />, label: "Settings" },
//     { icon: <FaShieldAlt />, label: "Security" },
//     { icon: <FaLock />, label: "Privacy and Security" },
//     { icon: <FaBell />, label: "Notification" },
//     { icon: <FaGlobe />, label: "Language" },
//   ];

//   const handleClose = () => {
//     navigate(-1); 
//   };


//   <div className="profile-dashboard">
//         <FaTimes className="close-icon" onClick={handleClose} />

//         <div className="profile-header">
//           <img src={profileImg} alt="Profile" className="profile-img" />
//           <span className="profile-name">
//             Rapheal <br /> Stone
//           </span>
//         </div>

//         <ul className="profile-menu">
//           {menu.map((item, index) =>
//             item.spacer ? (
//               <li key={index} className="menu-spacer"></li>
//             ) : (
//               <li key={index} className="menu-item">
//                 <span className="icon">{item.icon}</span>
//                 <span className="label">{item.label}</span>
//               </li>
//             )
//           )}
//         </ul>
//       </div>