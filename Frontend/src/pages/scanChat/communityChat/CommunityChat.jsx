import { useState } from "react";
import ChatWrapper from "../../../components/scanChat/chatWrapper/ChatWrapper";
import Communities from "../../../components/scanChat/communities/Communities";
import "./communityChat.scss";

import { useNavigate } from "react-router-dom";
import CommunityBar from "../../../components/scanChat/communityBar/CommunityBar";

const CommunityChat = () => {
  return (
    <ChatWrapper className="chatwrap" type>
      <div className="community-chat">
        <div className="cc-wrapper">
          <CommunityBar  />
          <Communities />
        </div>
      </div>
      
    </ChatWrapper>
  );
};

export default CommunityChat;
