import React, { useContext, useEffect } from 'react'
import { MessagesContext } from '../../context/MessagesContext';
import { useNavigate } from 'react-router-dom';
import { Paths } from '../../utilities/path';


const MessageCont = () => {
  const navigate = useNavigate();
  const messages = useContext(MessagesContext);
  const currentTimeStamp = new Date().getHours();
  // const last_seen = dateTime - messages.lastSeen;
  useEffect(()=>{
    // for (let i = 0; i < messages.length; i) {
    //   const lastSeen = currentTimeStamp - messages[i].lastSeen;
    //   //setlastSeen
    // }
  },[])
  return (
    <React.Fragment>
      {messages.map((msg, index) => (
        <div
          key={index}
          onClick={() => navigate(`${Paths.CHAT_ROUTE}/${index}`)}
          className=" home-messgs background"
        >
          <div className="left">
            {msg.online && <span></span>}
            <img
              src={msg.imageSrc}
              style={{ width: "26px", height: "26px" }}
              alt=""
            />
            <div className="right ">
              <h5>{msg.name}</h5>
              <h6>{msg.text}</h6>
            </div>
          </div>

          <div className="end">
            {msg.unread !== 0 && <span className="msgSpan count">{msg.unread}</span>}
            <p>{msg.lastSeen}am</p>
          </div>
        </div>
      ))}
      {messages.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "30px" }}>Invalid search</p>
      )}
    </React.Fragment>
  );
}

export default MessageCont