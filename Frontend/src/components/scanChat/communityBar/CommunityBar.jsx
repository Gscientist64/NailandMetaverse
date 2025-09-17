
// import { useState } from "react";
// import "./communityBar.scss";
// import { IoIosPeople } from "react-icons/io";
// import { IoSearch } from "react-icons/io5";
// import { useNavigate } from "react-router-dom"; 
// import Communities from "../communities/Communities";

// const CommunityBar = () => {
//   const [clicked, setClicked] = useState(false);
//   const [activeTab, setActiveTab] = useState("all");

//   const navigate = useNavigate();

//   const handleClick = () => {
//     navigate("/scan-chat/setup");
//     setClicked(true);
//   };

//   const tabs = [
//     { id: "all", label: "All Chats", count: 0 },
//     { id: "discussion", label: "Discussion" },
//     { id: "media", label: "Media" },
//     { id: "events", label: "Live Events" },
//     { id: "members", label: "Members" },
//   ];

//   return (
//     <div className="community-bar">
//       <span className="title">Community</span>

//       <div className="cc-nav">
//         <div className="search">
//           <IoSearch className="search-icon" />
//           <input
//             className="c-input"
//             type="text"
//             placeholder="Search by conversations..."
//           />
//         </div>

//         <div className="buttons">
//           {/* <button
//             className={clicked ? "scan focus" : "scan"}
//             onClick={handleClick}
//           >
//             <img src="/scan-logo.png" alt="" />
//             <span> Scan to chat</span>
//           </button> */}
//           <button className="scan">
//             <IoIosPeople className="people-logo" />
//             <span>Create group</span>
//           </button>
//         </div>
//       </div>

//       <div className="nav-link-community">
//         {tabs.map((tab) => (
//           <div
//             key={tab.id}
//             className={`nav-display ${activeTab === tab.id ? "active" : ""}`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             <span className="dot">.</span>
//             <p>{tab.label}</p>
//             {tab.count != null && <span className="counts">{tab.count}</span>}
//           </div>
//         ))}
//       </div>

//       <div className="tab-content">
//         <Communities activeTab={activeTab} />
//       </div>
//     </div>
//   );
// };

// export default CommunityBar;

// import { useState } from "react";
// import "./communityBar.scss";
// import { IoIosPeople } from "react-icons/io";
// import { IoSearch } from "react-icons/io5";
// import { useNavigate } from "react-router-dom"; 
// import Communities from "../communities/Communities";

// const CommunityBar = () => {
//   const [clicked, setClicked] = useState(false);
//   const [activeTab, setActiveTab] = useState("all");

//   const navigate = useNavigate();

//   const handleClick = () => {
//     navigate("/scan-chat/setup");
//     setClicked(true);
//   };

//   const tabs = [
//     { id: "all", label: "All Chats", count: 0 },
//     { id: "discussion", label: "Discussion" },
//     { id: "media", label: "Media" },
//     { id: "events", label: "Live Events" },
//     { id: "members", label: "Members" },
//   ];

//   const handleTabClick = (tabId) => {

//     const comingSoonTabs = ["discussion", "media", "events", "members"];

//     if (comingSoonTabs.includes(tabId)) {
//       alert("Coming Soon 🚀");
//       return; 
//     }

//     setActiveTab(tabId);
//   };

//   return (
//     <div className="community-bar">
//       <span className="title">Community</span>

//       <div className="cc-nav">
//         <div className="search">
//           <IoSearch className="search-icon" />
//           <input
//             className="c-input"
//             type="text"
//             placeholder="Search by conversations..."
//           />
//         </div>

//         <div className="buttons">
//           <button className="scan">
//             <IoIosPeople className="people-logo" />
//             <span>Create group</span>
//           </button>
//         </div>
//       </div>

//       <div className="nav-link-community">
//         {tabs.map((tab) => (
//           <div
//             key={tab.id}
//             className={`nav-display ${activeTab === tab.id ? "active" : ""}`}
//             onClick={() => handleTabClick(tab.id)}
//           >
//             <span className="dot">.</span>
//             <p>{tab.label}</p>
//             {tab.count != null && <span className="counts">{tab.count}</span>}
//           </div>
//         ))}
//       </div>

//       <div className="tab-content">
//         <Communities activeTab={activeTab} />
//       </div>
//     </div>
//   );
// };
// export default CommunityBar;

const CommunityBar = () => {
  return (
  <div style={{ 
    display: "flex", 
    justifyContent: "center", 
    alignItems: "center", 
    height: "100%", 
    fontSize: "2rem", 
    fontWeight: "bold" 
  }}>
    🚀 Coming Soon 🚀
    
  </div>
  );
};

export default CommunityBar;