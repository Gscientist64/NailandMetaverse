import "./privateChatBox.scss";
import { MdLockOutline } from "react-icons/md";
import { BsCheck2All } from "react-icons/bs";

const PrivateChatBox = ({ isNew, messages }) => {
  return (
    <div className="private-chat-box">
      <div className="chat-body">
        {isNew ? (
          <div className="enc-notif">
            <div className="enc-notif-wrapper">
              <div className="enc-top">
                <MdLockOutline className="enc-icon" />
                <span className="enc-text">
                  Your chats are encrypted from back to end
                </span>
              </div>
              <div className="texts">
                <span className="title">Hi, I'm Raphael</span>
                <span className="desc">
                  I am a software engineer with an interest in art, gaming,
                  tech, music and photography. Let's get to know each other.
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="chats">
            <div className="enc-notif">
              <div className="enc-notif-wrapper">
                <div className="enc-top">
                  <MdLockOutline className="enc-icon" />
                  <span className="enc-text">
                    Your chats are encrypted from back to end
                  </span>
                </div>
              </div>
            </div>

            <div className="chat-list">
              {messages.map((message) => (
                <div
                  key={message.id}
                  // ref={messagesRef}
                  className={message.owner ? "chat-item owner" : "chat-item"}
                >
                  {!message.owner && <img src={message.img} alt="" />}
                  <div
                    className={message.owner ? "text-time owner" : "text-time"}
                  >
                    <span className="text">{message.text}</span>
                    <div className="time">
                      <span>08:10 am</span>
                      {message.owner && <BsCheck2All className="check-icon" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrivateChatBox;
