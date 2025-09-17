import ChatWrapper from "../../../components/scanChat/chatWrapper/ChatWrapper";
import Communities from "../../../components/scanChat/communities/Communities";
import PrivateBar from "../../../components/scanChat/privateBar/PrivateBar";
import Privates from "../../../components/scanChat/privates/Privates";
import "./privateChat.scss";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchUsers } from "../../../services/chatApi";

const PrivateChat = () => {
  
// auto-open first user if none selected
const navigate = useNavigate();
const { chatId } = useParams ? useParams() : { chatId: undefined };
useEffect(() => {
  (async () => {
    try {
      if (!chatId) {
        const list = await fetchUsers();
        if (Array.isArray(list) && list.length) {
          navigate(`/scan-chat/private/${list[0].id}`, { replace: true });
        }
      }
    } catch {}
  })();
}, [chatId, navigate]);

  return (
    <ChatWrapper>
      <div className="private-chat">
        <div className="pc-wrapper">
          <PrivateBar />
          <div className="items">
            <Privates />
            <div className="chat-container">Chat Container</div>
          </div>
        </div>
      </div>
      ;
    </ChatWrapper>
  );
};

export default PrivateChat;
