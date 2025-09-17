import "./Members.scss";

const MemberData = [
  {
    id: 1,
    img: "/icon4.png",
    subtitle: "Aduke dark skin",
    writeUp: "UX Designer . Active contributor . Member for 2 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 2,
    img: "/naicoin.png",
    subtitle: "John Joe",
    writeUp: "Frontend Developer . Top poster . Member for 4 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 3,
    img: "/recommendation1.png",
    subtitle: "Lizzy Lane",
    writeUp: "Product Manager . Event organizer . Member for 3 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 4,
    img: "/recommendation2.png",
    subtitle: "Modupe Lola",
    writeUp: "UX Designer . Active contributor . Member for 2 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 5,
    img: "/icon4.png",
    subtitle: "Aduke dark skin",
    writeUp: "UX Designer . Active contributor . Member for 2 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 6,
    img: "/naicoin.png",
    subtitle: "John Joe",
    writeUp: "Frontend Developer . Top poster . Member for 4 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 7,
    img: "/recommendation1.png",
    subtitle: "Lizzy Lane",
    writeUp: "Product Manager . Event organizer . Member for 3 years",
    button1: "View profile",
    button2: "Follow",
  },
  {
    id: 8,
    img: "/recommendation2.png",
    subtitle: "Modupe Lola",
    writeUp: "UX Designer . Active contributor . Member for 2 years",
    button1: "View profile",
    button2: "Follow",
  },
];

const Members = () => {
  return (
    <div className="members">
      {MemberData.map((member) => (
        <div className="member-card" key={member.id}>
          <img src={member.img} alt={member.subtitle} className="member-img" />
          <div className="member-info">
            <h4>{member.subtitle}</h4>
            <p>{member.writeUp}</p>
          </div>
          <div className="btn-group">
            <button className="member-btn view">{member.button1}</button>
            <button className="member-btn follow">{member.button2}</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Members;
