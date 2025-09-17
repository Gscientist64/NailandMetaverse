import "./LiveEvents.scss";
import { MdArticle } from "react-icons/md";
import { FaVideo } from "react-icons/fa";
import { FaMicrophone } from "react-icons/fa";

const eventData = [
  {
    id: 1,
    title: "Blog Post",
    subtitle: "Design System",
    writeUp: "A comprehensive guide to building scalable design systems for product teams",
    button: "Explore",
  },
  {
    id: 2,
    title: "Video",
    subtitle: "Coding Workshop",
    writeUp: "Learn React hooks with this hands-on tutorial from our senior designer",
    button: "Explore",
  },
  {
    id: 3,
    title: "Podcast",
    subtitle: "Tech Friends",
    writeUp: "Weekly discussions about emerging technology and industry insights",
    button: "Explore",
  },
  
    {
    id: 4,
    title: "Blog Post",
    subtitle: "Design System",
    writeUp: "A comprehensive guide to building scalable design systems for product teams",
    button: "Explore",
  },
  {
    id: 5,
    title: "Video",
    subtitle: "Coding Workshop",
    writeUp: "Learn React hooks with this hands-on tutorial from our senior designer",
    button: "Explore",
  },
  {
    id: 6,
    title: "Podcast",
    subtitle: "Tech Friends",
    writeUp: "Weekly discussions about emerging technology and industry insights",
    button: "Explore",
  },
];

const getIcon = (title) => {
  if (title.toLowerCase().includes("blog")) return <MdArticle className="icon" />;
  if (title.toLowerCase().includes("video")) return <FaVideo className="icon" />;
  if (title.toLowerCase().includes("podcast")) return <FaMicrophone className="icon" />;
  return null;
};

const LiveEvents = () => {
  return (
    <div className="live-events">
      {eventData.map((event) => (
        <div className="event-card" key={event.id}>
          {getIcon(event.title)}
          <div className="event-info">
            <p>{event.title}</p>
            <h4 className="subtitle">{event.subtitle}</h4>
            <p className="write-up">{event.writeUp}</p>
          </div>
          <button className="event-btn">{event.button}</button>
        </div>
      ))}
    </div>
  );
};

export default LiveEvents;
