import React from "react";
import { useSelector } from "react-redux";

const links = [
  {
    id: 1,
    name: "Home",
    url: "/",
  },
  {
    id: 2,
    name: "About",
    url: "/",
  },
  {
    id: 3,
    name: "Consult",
    url: "/",
  },
  {
    id: 4,
    name: "Contact",
    url: "/",
  },
  {
    id: 5,
    name: "Learn More",
    url: "/",
  },
  {
    id: 6,
    name: "Questions",
    url: "/",
  },
];

const Sidebar = () => {
  const { menuOpen } = useSelector((state) => state.utils);

  return (
    <div className={menuOpen ? "side-bar active" : "side-bar"}>
      <div className="wrapper">
        <ul>
          {links.map((link) => (
            <li key={link.id}>{link.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
