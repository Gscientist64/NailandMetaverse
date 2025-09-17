import { useState } from "react";
import "./communitychatHeader.scss";
import CommunityChatModal from "../scanChat/communityChatModal/CommunityChatModal";

const onlines = [
  { id: 1, img: "/online1.png" },
  { id: 2, img: "/online2.png" },
  { id: 3, img: "/online3.png" },
  { id: 4, img: "/online4.png" },
  { id: 5, img: "/online5.png" },
  //   { id: 6, img: "/online1.png" },
  //   { id: 7, img: "/online2.png" },
  //   { id: 8, img: "/online3.png" },
  //   { id: 9, img: "/online4.png" },
  //   { id: 10, img: "/online5.png" },
];

const CommunityChatHeader = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="chat-header">
      {openModal && <CommunityChatModal setOpenModal={setOpenModal} />}

      <div className="ch-wrapper">
        <div className="ch-left">
          <img src="/online5.png" alt="" />
          <div className="user-name">
            <span className="u-name">Lets Game</span>
            <span className="u-online">205 people currently chatting</span>
          </div>
        </div>
        <div className="ch-right">
          {onlines.map((o, index) => (
            <div key={index} className="online-user">
              <img
                src={o.img}
                alt=""
                onClick={() => setOpenModal((prev) => !prev)}
              />
              {index === onlines.length - 1 && (
                <span className="user-count">+{onlines.length}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityChatHeader;
