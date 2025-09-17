// import React, { useCallback, useEffect, useMemo, useState } from 'react'
// import "./chat.scss"
// import { MessagesSchema } from '../../schemas/MessagesSchema';
// import { MessagesContext } from '../../context/MessagesContext';
// import MessageCont from '../../sharedComponents/messages/MessageCont';
// import { messagesList } from '../../utilities/custom';
// import { useDispatch, useSelector } from 'react-redux';
// import { filter } from '../../redux/slices/FilterSlice';
// import { modalOpen } from '../../redux/slices/ModalSlice';
// import { Outlet, useLocation } from 'react-router-dom';
// import { Paths } from '../../utilities/path';

// const Chat = () => {
//     const [active, setActive] = useState(0);
//     const [msg, setMsg] = useState([MessagesSchema]);
//     const [search, setSearch] = useState("");
//     const [directMessages, setDirectMessages] = useState(0);
//     const [onlineUserCount, setOnlineUserCount] = useState(0);
//     const status = useSelector((state) => state.filterSlice.filterStatus);
//     const filteredArray = useSelector((state) => state.filterSlice.filterArray);
//     const modal = useSelector((state) => state.modal.modalState);
//     const dispatch = useDispatch();
//     let currentState = status;
//     const location = useLocation();
//     const messageIndexPath = location.pathname === Paths.CHAT_ROUTE;

//     const handleFilter = ()=>{
//         const filterTerm = {searchString: search, filterStatus: currentState, filterArray: msg}
//         dispatch(filter(filterTerm));
//     }

//     const getDIrectMessages = () => messagesList.reduce(
//         (accumulator, message)=> accumulator += message.unread,0);

//     const getOnlineUsers= ()=> messagesList.reduce((accumulator, onlineCount) => accumulator += onlineCount.online, 0);

//     const checkStatus = (index)=> {
//        const savedData = JSON.parse(sessionStorage.getItem("MSG"));
//         setActive(index)
//         switch (index) {
//             case 1:
//                 const onlineUsers = savedData.filter((user) => user.online);
//                 setMsg(onlineUsers);
//                 break;
//             case 2:
//                 const archieveChat = savedData.filter((message) => message.archieve);
//                 setMsg(archieveChat);
//                 break;  
//             default:
//                 setMsg(savedData)
//                 break;
//         } 
//     }
//     useEffect(()=>{
//         setMsg(messagesList);
//         sessionStorage.setItem('MSG', JSON.stringify(messagesList));
//         setDirectMessages(getDIrectMessages());
//         setOnlineUserCount(getOnlineUsers);
//     },[])

//     useEffect(()=>{
//        handleFilter();
//     },[search])

//   return (
//     <div className="chat-container">
//       <div className="chat-inner">
//         <div className="lefts ">
//             <div className="direct">
//                 <h5>Chat</h5>
//             </div>
//             <div className="search">
//                 <input type="text" placeholder='Search for conversation...'onChange={(e)=> setSearch(e.target.value)} className='search background' />
//             </div>
//             <div className="status">
//                 <span onClick={()=>checkStatus(0)} className={`${active === 0 ? 'active': ''}`}>All <p className='count'>{directMessages}</p></span>
//                 <span onClick={()=> checkStatus(1)} className={`${active === 1 ? 'active': ''}`}>Online <p className='count'>{onlineUserCount}</p></span>
//                 <span onClick={()=>checkStatus(2)} className={`${active === 2 ? 'active': ''}`}>Archieve</span>
//             </div>
//             <MessagesContext.Provider value={ currentState ? filteredArray : msg }>
//                 <MessageCont />
//             </MessagesContext.Provider>
//         </div>
//        {messageIndexPath && <div className="rights app-bg">
//             <div className="naichat">
//                 <img src="/nai-chat.png" alt="" />
//                 <h6>NaiChat</h6>
//                 <span>Create new chat to start a conversation</span>
//             </div>
//         </div>}
//         <Outlet/>
//       </div>
//     </div>
//   );
// }

// export default Chat

const Chat = () => {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100%", 
      fontSize: "2rem", 
      width:"100%",
      backgroundColor:"#100b0a",
      fontWeight: "bold" 
    }}>
      🚀 Coming Soon 🚀
      
    </div>
  );
};

export default Chat;
