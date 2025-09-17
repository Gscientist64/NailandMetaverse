import "./privatechatHeader.scss";
import { MdOutlineVideoCall } from "react-icons/md";
import { BsTelephonePlus } from "react-icons/bs";
import { HiDotsVertical } from "react-icons/hi";
import { useState } from "react";
import PrivateChatModal from "../privateChatModal/PrivateChatModal";

const PrivateChatHeader = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="chat-header">
      {openModal && <PrivateChatModal setOpenModal={setOpenModal} />}
      <div className="ch-wrapper">
        <div className="ch-left">
          <img src="/online5.png" alt="" />
          <div className="user-name">
            <span className="u-name">Raphael Stone</span>
            <span className="u-online">Online</span>
          </div>
        </div>
        <div className="ch-right">
          <MdOutlineVideoCall className="ch-icon" />
          <BsTelephonePlus className="ch-icon" />
          <HiDotsVertical
            onClick={() => setOpenModal((prev) => !prev)}
            className="ch-icon"
          />
        </div>
      </div>
    </div>
  );
};

export default PrivateChatHeader;
