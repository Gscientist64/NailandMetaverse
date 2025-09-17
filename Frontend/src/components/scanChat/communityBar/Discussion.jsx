import "./discussion.scss";

const discussionData = [
  {
    id: 1,
    name: "Code for fun",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/code-fun.jpg",
    join: "Join discussion",
  },
  {
    id: 2,
    name: "UX Design Principles",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/microsoft-skill.png",
    join: "Join discussion",
  },
  {
    id: 3,
    name: "Life and soul brief",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/life-soul.jpg",
    join: "Join discussion",
  },
  {
    id: 4,
    name: "Tech beyond trick",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/code-fun.jpg",
    join: "Join discussion",
  },
  {
    id: 5,
    name: "Calculus for maths",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/life-soul.jpg",
    join: "Join discussion",
  },
    {
    id: 6,
    name: "Code for fun",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/code-fun.jpg",
    join: "Join discussion",
  },
  {
    id: 7,
    name: "UX Design Principles",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/microsoft-skill.png",
    join: "Join discussion",
  },
  {
    id: 8,
    name: "Life and soul brief",
    start: "Started by Eucheria · 23 comments · 10mins",
    img: "/life-soul.jpg",
    join: "Join discussion",
  },
];

const Discussion = () => {
  return (
    <div className="discussion-list">
      {discussionData.map((item, index) => (
        <div className="discussion-card" key={index}>
          <div className="left">
            <img src={item.img} alt={item.name} />
            <div className="info">
              <div>
                <h4>{item.name}</h4>
              <p>{item.start} <br /> ago</p>
              </div>
              <div>
                <span>{item.join}</span>
              </div>
            </div>
          </div>
        
        </div>
      ))}
    </div>
    
  );
  
};

export default Discussion;
