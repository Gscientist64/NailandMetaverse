import { useSelector } from "react-redux";

const FollowedCommunity = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="community-grid">
      {user?.followedCommunities?.length > 0 ? (
        user.followedCommunities.map((c, idx) => (
          <div key={idx} className="community-card">
            <img src={c.image} alt={c.title} className="community-img" />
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
        <p>No followed communities found</p>
      )}
    </div>
  );
};

export default FollowedCommunity;
