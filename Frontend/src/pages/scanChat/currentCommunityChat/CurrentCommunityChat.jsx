import "./currentCommunityChat.scss";
import ChatFooter from "../../../components/scanChat/privateChatFooter/PrivateChatFooter";
import ChatWrapper from "../../../components/scanChat/chatWrapper/ChatWrapper";
import { MdLockOutline } from "react-icons/md";
import { BsCheck2All } from "react-icons/bs";
import CommunityChatHeader from "../../../components/communityChatHeader/CommunityChatHeader";

const chats = [
  {
    id: 1,
    userImg: "/online5.png",
    owner: false,
    post: {
      name: "Official games task",
      img: "/community-chat-image.png",
      desc: "https://www.figma.com/design/x327Yt9C3BOGE4ExTGzXrj/NAILAND-FILE?node-id=172-1048&p=f&t=TiSx45YZGuMEFGMI-0",
    },
  },
  {
    id: 2,
    userImg: "/online4.png",
    owner: false,
    post: {
      name: "Official games task",
      img: "/community-chat-image.png",
      desc: "Quickly get ready to gather the documentation that will make it faster and settles all bla bla bla.",
    },
  },
  {
    id: 3,
    userImg: "/online1.png",
    owner: true,
    post: {
      name: "Official games task",
      img: "/community-chat-image.png",
      desc: "Please guys let's do well to click the link and register ahead for the game.",
    },
  },
  {
    id: 4,
    userImg: "/online3.png",
    owner: true,
    post: {
      name: "Oliver Twist",
      desc: "Quickly get ready to gather the documentation that will make it faster and settles all bla bla bla.Quickly get ready to gather the documentation that will make it faster and settles all bla bla bla.",
    },
  },
];

const CurrentCommunityChat = () => {
  const isNew = false;
  return (
    <ChatWrapper type="community">
      <div className="current-community-chat">
        <div className="cc-wrapper">
          <CommunityChatHeader />
          <div className="chat-body">
            {isNew ? (
              <div className="enc-notif">
                <div className="enc-notif-wrapper">
                  <div className="enc-top">
                    <p>
                      Welcome to get ready to gather the documentation that will
                      make it faster and settles all bla bla. Quickly get ready
                      to get ready to gather the documentation that will make it
                      faster and settles all bla bla.
                    </p>
                    <div className="enc-texts">
                      <MdLockOutline className="enc-icon" />
                      <span className="enc-text">
                        Your chats are encrypted from back to end
                      </span>
                    </div>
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
                  <div className="chat-item owner">
                    <div className="text-time owner">
                      <span className="text">
                        Hello Raphael Stone, my name is Nailand Official
                      </span>
                      <div className="time">
                        <span>08:10 am</span>
                        <BsCheck2All className="check-icon" />
                      </div>
                    </div>
                  </div>

                  <div className="chat-item">
                    <img src="/online5.png" alt="" />
                    <div className="text-time">
                      <span className="text">Hello Nailand Official</span>
                      <div className="time">
                        <span>08:10 am</span>
                      </div>
                    </div>
                  </div>
                  <div className="chat-item owner">
                    <div className="text-time owner">
                      <span className="text">
                        Please get ready to gather the documentaion that will
                        make it faster.
                      </span>
                      <div className="time">
                        <span>08:10 am</span>
                        <BsCheck2All className="check-icon" />
                      </div>
                    </div>
                  </div>
                  <div className="chat-item">
                    <img src="/online5.png" alt="" />
                    <div className="text-time">
                      <span className="text">Hello Nailand Official</span>
                      <div className="time">
                        <span>08:10 am</span>
                      </div>
                    </div>
                  </div>
                  <div className="chat-item owner">
                    <div className="text-time owner">
                      <span className="text">
                        Please get ready to gather the documentaion that will
                        make it faster.
                      </span>
                      <div className="time">
                        <span>08:10 am</span>
                        <BsCheck2All className="check-icon" />
                      </div>
                    </div>
                  </div>
                  <div className="chat-item owner">
                    <div className="text-time owner">
                      <span className="text">
                        Please get ready to gather the documentaion that will
                        make it faster.
                      </span>
                      <div className="time">
                        <span>08:10 am</span>
                        <BsCheck2All className="check-icon" />
                      </div>
                    </div>
                  </div>
                  <div className="chat-item">
                    <img src="/online5.png" alt="" />
                    <div className="text-time">
                      <span className="text">Hello Nailand Official</span>
                      <div className="time">
                        <span>08:10 am</span>
                      </div>
                    </div>
                  </div>
                  <div className="chat-item">
                    <img src="/online5.png" alt="" />
                    <div className="text-time">
                      <span className="text">Hello Nailand Official</span>
                      <div className="time">
                        <span>08:10 am</span>
                      </div>
                    </div>
                  </div>
                  <div className="chat-item owner">
                    <div className="text-time owner">
                      <span className="text">
                        Please get ready to gather the documentaion that will
                        make it faster.
                      </span>
                      <div className="time">
                        <span>08:10 am</span>
                        <BsCheck2All className="check-icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <ChatFooter />
        </div>
      </div>
    </ChatWrapper>
  );
};

export default CurrentCommunityChat;
