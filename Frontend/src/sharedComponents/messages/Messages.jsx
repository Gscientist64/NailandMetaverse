import React, { useEffect, useState } from 'react'
import "./messages.scss"
import MessageCont from './MessageCont';
import { MessagesContext } from '../../context/MessagesContext';
import { MessagesSchema } from '../../schemas/MessagesSchema';
//import { messagesList } from '../../utilities/custom';

const Messages = () => {
  const [msgLst, setMsgLst] = useState([MessagesSchema]);
  const [privateMsg, setPrivateMsg] = useState(0);
  //reducer function here works just like for loop it takes 2 parameter
  //1 is the accumulator 2 msg from the loop and return accummulaated result note that the 0 
  //at the end of the bracket is the initial val for the accummulator.
  const getTotalPrivateMessages = () => messagesList.reduce(
    (accummulator, msg)=> accummulator += msg.unread, 0);

  useEffect(()=> {
    setMsgLst(messagesList);
  }, [])
  useEffect(()=> {
    setPrivateMsg(getTotalPrivateMessages());
  }, [privateMsg])
  return (
    <div className="home-messages">
      <div className="home-messb app-bg">
        <h5>Messages</h5>
        <div className="home-private">
          <span>Private messages</span>
          <span className='msgSpan'>{ privateMsg !== 0 && `${privateMsg}`}</span>
        </div>
        <MessagesContext.Provider value={msgLst}>
          <MessageCont />
        </MessagesContext.Provider>
      </div>
    </div>
  );
}

export default Messages