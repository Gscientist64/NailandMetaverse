
import { useEffect, useState } from "react";
//import { CommunityChatList } from "../../../utilities/custom";
import { MessagesSchema } from "../../../schemas/MessagesSchema";
import { MessagesContext } from "../../../context/MessagesContext";
import MessageCont from "../../../sharedComponents/messages/MessageCont";

const AllChats = () => {
  const [communityChat, setCommunityChat] = useState([MessagesSchema]);

  useEffect(() => {
    setCommunityChat(CommunityChatList);
  }, []);

  return (
    <div className="chat-list">
      <MessagesContext.Provider value={communityChat}>
        <MessageCont />
      </MessagesContext.Provider>
    </div>
  );
};

export default AllChats;
