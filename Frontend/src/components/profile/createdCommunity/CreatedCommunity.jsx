import "./createdCommunity.scss";
import { useSelector } from "react-redux";

const CreatedCommunity = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="community-grid">
      {user?.createdCommunities?.length > 0 ? (
        user.createdCommunities.map((c, idx) => (
          <div key={idx} className="community-card">
            <img
              src={c.image}
              alt={c.title}
              className="community-img"
            />
            <div className="community-content">
              <div className="community-title">
                <p>{c.heading}</p>
                <h6>{c.title}</h6>
              </div>
              <p className="community-desc">{c.desc}</p>
            </div>
          </div>
        ))
      ) : (
        <p>No created communities found</p>
      )}
    </div>
  );
};

export default CreatedCommunity;
