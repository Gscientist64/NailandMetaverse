import "./privateChatModal.scss";
import { IoIosInformationCircleOutline, IoIosArrowBack } from "react-icons/io";
import {
  MdOutlineToggleOff,
  MdOutlineToggleOn,
  MdBlock,
  MdOutlineVolumeMute,
} from "react-icons/md";
import { BiBrushAlt } from "react-icons/bi";
import { useState } from "react";

const actions = [
  {
    id: 1,
    icon: <IoIosInformationCircleOutline />,
    text: "Report",
    type: "report",
  },
  {
    id: 2,
    icon: <MdBlock />,
    text: "Block",
    toggleIcon: <MdOutlineToggleOn />,
    type: "block",
  },
  {
    id: 3,
    icon: <MdOutlineVolumeMute />,
    text: "Mute",
    type: "mute",
  },
  {
    id: 4,
    icon: <BiBrushAlt />,
    text: "Clear chat",
    type: "clearChat",
  },
];

const PrivateChatModal = ({ setOpenModal }) => {
  const [type, setType] = useState("");

  const handleAction = () => {
    setOpenModal((prev) => !prev);
  };

  const handleCancel = () => {
    setOpenModal((prev) => !prev);
  };

  const handleClick = (actionType) => {
    actionType !== "mute" && setType(actionType);
  };
  return (
    <div className="private-chat-modal">
      <div className="pcm-wrapper">
        <div className="pmc-wrapper-left">
          <div className="pcm-top">
            <IoIosArrowBack
              style={{ fontSize: "22px" }}
              onClick={() => setOpenModal((prev) => !prev)}
            />
          </div>
          <div className="pcm-bottom">
            {actions.map((action) => (
              <div
                className="action"
                onClick={() => handleClick(action.type)}
                key={action.id}
              >
                <div className="a-left">
                  <span className="icon">{action.icon}</span>
                  <span>{action.text}</span>
                </div>
                {action.text === "Block" && (
                  <div className="a-right">
                    <MdOutlineToggleOn className="icon" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        {type && (
          <div className="pmc-wrapper-right">
            <span className="title">
              {type === "report"
                ? "Report Raphael Stone"
                : type === "block"
                ? "Block Raphael Stone"
                : type === "clearChat" && "Clear chat"}
            </span>
            <p className="desc">
              {type === "report"
                ? "This user willl not be notified of your report on them..."
                : type === "block"
                ? "This user will not be able to call or message you. This user will not be notified you blocked them. The last 5 messages of this chat will be sent to Nailand..."
                : type === "clearChat" &&
                  "Clearing your chat with Raphael Stone is not recoverable."}
            </p>
            <div className="buttons">
              <button onClick={handleCancel}>Cancel</button>
              <button onClick={handleAction} className="take-action-btn">
                {type === "report"
                  ? "Report"
                  : type === "block"
                  ? "Block"
                  : type === "clearChat" && "Clear"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrivateChatModal;
