import "./communities.scss";
import { useEffect, useState } from "react";
import { MessagesSchema } from "../../../schemas/MessagesSchema";
import MessageCont from "../../../sharedComponents/messages/MessageCont";
import { MessagesContext } from "../../../context/MessagesContext";
import Discussion from "../communityBar/Discussion";
import AllChats from "../communityBar/AllChats";
import Media from "../communityBar/Media";
import LiveEvents from "../communityBar/LiveEvents";
import Members from "../communityBar/Members";

const Communities = ({ activeTab }) => {
  const [communityChat, setCommunityChat] = useState([MessagesSchema]);

  // Removed CommunityChatList since no dummy data is used
  useEffect(() => {
    setCommunityChat([]); // empty list until backend provides data
  }, []);

  return (
    <div className="communities">
      {activeTab === "all" && <AllChats />}
      {activeTab === "discussion" && <Discussion />}
      {activeTab === "media" && <Media />}
      {activeTab === "events" && <LiveEvents />}
      {activeTab === "members" && <Members />}
    </div>
  );
};

export default Communities;
