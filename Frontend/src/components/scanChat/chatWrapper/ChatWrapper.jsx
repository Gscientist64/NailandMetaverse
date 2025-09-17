import { useLocation } from "react-router-dom";
import ChatLeft from "../chatLeft/ChatLeft";
// import ChatRight from "../chatRight/ChatRight";
import "./chatWrapper.scss";
import { Paths } from "../../../utilities/path";

const ChatWrapper = ({ children, type }) => {
  const location = useLocation();
  const chartPath = location.pathname === Paths.CHAT_ROUTE;

  return (
    <div className="chat-wrapper">
      <ChatLeft type={type} />
      {children}
      {/* ChatRight removed */}
    </div>
  );
};

export default ChatWrapper;
