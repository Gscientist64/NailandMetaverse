import { useNavigate } from "react-router-dom";
import "./find.scss";

const Find = () => {
  const navigate = useNavigate();
  return (
    <div className="find">
      <div className="wrapper">
        <div className="f-top">
          <div className="ft-left">
            <div className="f-texts">
              <p className="f-title">
                Find New Friends On <br /> The Free Metaverse <br /> Community
              </p>
              <p className="f-desc">
                Meet and have global refined interaction on a social blockchain
                based virtual reality platform where boundaries and consent are
                respected
              </p>
            </div>
            <div className="f-buttons">
              <button
                onClick={() => navigate("auth/register")}
                className="get-started"
              >
                Get Started
              </button>
              <button disabled={true}>Learn more</button>
            </div>
          </div>
          <div className="ft-right">
            <img src="/img1.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Find;
