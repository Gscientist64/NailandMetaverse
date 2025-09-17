import "./Media.scss";
import { MdMoreHoriz } from "react-icons/md";
import { AiOutlineHeart } from "react-icons/ai";
import { FaRetweet } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { MdAnalytics } from "react-icons/md";

const MediaData = [
  {
    id: 1,
    img: "/online3.png",
    name: "Peterson Adene",
    nametag: "@toluene · 1h",
    followBtn: "+ Follow",
    writeUp: "Hi Folks,",
  },
  {
    id: 2,
    img: "/online4.png",
    name: "Okoro Chika",
    nametag: "@toluene · 1h",
    followBtn: "+ Follow",
    writeUp: "Hi Folks,",
    screenImg: "/Naiworld.jpg",
  },
  {
    id: 3,
    img: "/online3.png",
    name: "Abner Tolu",
    nametag: "@toluene · 1h",
    followBtn: "+ Follow",
    writeUp: "Hi Folks,",
    screenImg: "/life-soul.jpg",
    likes: 42,
    retweets: 18,
    send:4,
    postActivities:33,
  },
];

const Media = () => {
  return (
    <div className="media-list">
      {MediaData.map((item, index) => (
        <div className="media-card" key={index}>
          <div className="header">
            <div className="left">
              <img src={item.img} alt={item.name} className="avatar" />
              <div className="name">
                <h4>{item.name}</h4>
                <p>{item.nametag}</p>
              </div>
            </div>
            <div className="follow">
              <div>
                <p className="followbtn">{item.followBtn}</p>
                <MdMoreHoriz />
              </div>
            </div>
          </div>

          <p className="write-up">
            {item.writeUp}
            <br />
            Design is blah bhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
          </p>

         

          {item.screenImg && (
            <div className="media-img">
              <img src={item.screenImg} alt="shared content" />
            </div>
           )} 
           <div className="icons">
            
              <p> <span><AiOutlineHeart /></span> {item.likes }</p>
              
              <p> <span><AiOutlineHeart /></span> {item.likes }</p>
              
             <p> <span><FaRetweet /></span>  {item.retweets}</p>
              
               <p><span><FiSend /></span>{item.send}</p>
         
              <p><span><MdAnalytics /> </span>{item.postActivities}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Media;
