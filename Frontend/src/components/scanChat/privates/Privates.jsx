
import { Link, useNavigate } from "react-router-dom";
import "./privates.scss";
import { IoSearch } from "react-icons/io5";
import { useEffect, useState } from "react";
import { fetchUsers } from "../../../services/chatApi";

const Privates = () => {
  const [users, setUsers] = useState([]);
  const [term, setTerm] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const list = await fetchUsers();
        setUsers(list);
      } catch (e) {
        console.error("Failed to load users", e);
      }
    })();
  }, []);

  const filtered = users.filter(u => (u.name || u.username || "").toLowerCase().includes(term.toLowerCase()));

  return (
    <div className="privates">
      <div className="top">
        <div className="search">
          <IoSearch />
          <input placeholder="Search users..." value={term} onChange={(e)=>setTerm(e.target.value)} />
        </div>
      </div>
      <div className="items">
        {filtered.map(u => (
          <Link key={u.id} to={`/scan-chat/private/${u.id}`} className="item">
            <img src={u.avatar || "/default-avatar.png"} alt="" />
            <div className="texts">
              <span className="name">{u.name || u.username || "User"}</span>
              <span className="last">Tap to open chat</span>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && <span className="empty">No users</span>}
      </div>
    </div>
  );
};

export default Privates;
