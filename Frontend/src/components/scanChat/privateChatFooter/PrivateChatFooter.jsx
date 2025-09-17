import "./privatechatFooter.scss";
import { FaRegFaceLaugh } from "react-icons/fa6";
import { BiMicrophone } from "react-icons/bi";
import { IoCameraOutline, IoSendOutline } from "react-icons/io5";
import { useState } from "react";

const PrivateChatFooter = ({ setIsNew, messages, setMessages }) => {
  const [text, setText] = useState("");

  const handleClick = async () => {
    if (!text) return;

    setMessages([...messages, { id: new Date().getTime(), text, owner: true }]);
    setIsNew(false);
    setText("");
  };

  return (
    <div className="chat-footer">
      <div className="cf-wrapper">
        <div className="f-left">
          <div className="input-container">
            <FaRegFaceLaugh className="c-icon" />
            <input
              type="text"
              placeholder="Message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <div className="c-icons">
            <BiMicrophone className="c-icon" />
            <IoCameraOutline className="c-icon" />
          </div>
        </div>
        <div className="f-right">
          <IoSendOutline className="m-icon" onClick={handleClick} />
        </div>
      </div>
    </div>
  );
};

export default PrivateChatFooter;
