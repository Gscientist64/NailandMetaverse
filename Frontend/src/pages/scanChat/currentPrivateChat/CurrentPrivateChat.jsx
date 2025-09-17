
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { fetchMessages, sendText, sendFile } from "../../../services/chatApi";
import { socket } from "../../../services/socket";
import "./currentPrivateChat.scss";

function getMyId(){
  try {
    const a = JSON.parse(localStorage.getItem("USER_AUTH")||"null");
    if (a && (a.id || a.user?.id)) return a.id || a.user?.id;
    const b = JSON.parse(localStorage.getItem("AUTH_DATA")||"null");
    if (b && (b.id || b.user?.id)) return b.id || b.user?.id;
    return null;
  } catch { return null; }
}


export default function CurrentPrivateChat(){
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const { chatId } = useParams();
  const peer = chatId || params.get("peer");
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const listRef = useRef(null);

  useEffect(()=>{
    if(!peer) return;
    (async () => {
      const res = await fetchMessages(peer, 30);
      const me = getMyId();
      const arr = (res.messages || []).map(m => ({...m, owner: me && (m.sender_id===me)}));
      setMessages(arr);
    })();
    const s = socket;
    const onNew = (m) => {
      const me = getMyId();
      m = {...m, owner: me && (m.sender_id===me)};
      if (m.sender_id === peer || m.receiver_id === peer) {
        setMessages(prev => [...prev, m]);
        listRef.current?.scrollTo(0, listRef.current.scrollHeight);
      }
    };
    s.on("message:new", onNew);
    return () => { s.off("message:new", onNew); };
  }, [peer]);

  const handleSend = async () => {
    if(!text.trim()) return;
    const m = await sendText(peer, text.trim());
    setMessages(prev => [...prev, m]);
    setText("");
    listRef.current?.scrollTo(0, listRef.current.scrollHeight);
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if(!file) return;
    const m = await sendFile(peer, file);
    setMessages(prev => [...prev, m]);
    listRef.current?.scrollTo(0, listRef.current.scrollHeight);
  };

  if(!peer) return <div className="current-private-chat"><div className="empty">Select a user</div></div>;

  return (
    <div className="current-private-chat">
      <div className="messages" ref={listRef}>
        {messages.map(m => (
          <div key={m._id} className={"msg " + (m.owner ? "owner" : (m.sender_id === peer ? "peer" : "me"))}>
            {m.text && <p>{m.text}</p>}
            {m.media_url && <a href={m.media_url} target="_blank" rel="noreferrer">Attachment</a>}
          </div>
        ))}
      </div>
      <div className="composer">
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message"/>
        <input type="file" onChange={handleFile} />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
