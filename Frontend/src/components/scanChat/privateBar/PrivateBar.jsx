import React from "react";
import "./privateBar.scss";
import { HiDotsVertical } from "react-icons/hi";
import { FaLock, FaCamera, FaRegSmile } from "react-icons/fa";
import { MdDoneAll, MdSend } from "react-icons/md";

const PrivateBar = () => {
  return (
    <div className="private-bar">
   
      <div className="pc-nav">
        <div className="pb-right">
          <div className="pb-user-info">
            <img src="/online1.png" alt="user" />
            <div className="pb-texts">
              <span className="pb-name">Afolabi Emmanuel</span>
              <div className="pb-online">
                <span className="online-indicator" />
                <span className="online-text">Online</span>
              </div>
            </div>
          </div>
          <HiDotsVertical className="pb-dot" />
        </div>
      </div>

    
      <div className="scrollable-content">
        <div className="encrypted-chat">
          <FaLock />
          <span>Your chat is encrypted from end to end</span>
        </div>

        <div className="chat-messages">
          <h6 >Afolabi Emmanuel</h6>
          <div className="chat-text">
            <span>
              Hi, trust you're doing well? I'm a budding Brand Designer, hope to collaborate with you on a project soon.
            </span>
          </div>
          <p className="time-display">10:12am<MdDoneAll className="read-icon" /></p>
        </div>

        <div className="chat-messages-left">
          <h6 className="name-chat" >You</h6>
          <div className="chat-text-left">
            <span>Yes, I'm very well. Sure, I'll collaborate with you. I do design in general.</span>
          </div>
          <p>08:10am<MdDoneAll className="read-icon-left" /></p>
        </div>

         <div className="chat-messages">
          <h6>Afolabi Emmanuel</h6>
          <div className="chat-text">
            <span>
              Hi, trust you're doing well? I'm a budding Brand Designer, hope to collaborate with you on a project soon.
            </span>
          </div>
          <p className="time-display">10:12am<MdDoneAll className="read-icon" /></p>
        </div>

          <div className="chat-messages-left">
          <h6 className="name-chat" >You</h6>
          <div className="chat-text-left">
            <span>Yes, I'm very well. Sure, I'll collaborate with you. I do design in general.</span>
          </div>
          <p>08:10am<MdDoneAll className="read-icon-left" /></p>
        </div>
      </div>


      
      <div className="display-input">
        <div className="input-field">
          <FaRegSmile className="icon" />
          <input className="input" type="text" placeholder="Message..." />
          <FaCamera className="icon" />
        </div>
        <MdSend className="send-icon" />
      </div>

      <div className="display-input">
        <div className="input-field">
          <FaRegSmile className="icon" />
          <input className="input" type="text" placeholder="Message..." />
          <FaCamera className="icon" />
        </div>
        <MdSend className="send-icon" />
      </div>
    </div>
  );
};

export default PrivateBar;
