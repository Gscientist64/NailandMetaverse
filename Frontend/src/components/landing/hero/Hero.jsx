import { useNavigate, useNavigation } from "react-router-dom";
import "./hero.scss";

const Hero = () => {
  const navigate = useNavigate()
  return (
    <div className="hero">
      <div className="wrapper">
        <div className="top-hero">
          <div className="texts">
            <span className="small-text">Your Social Defi Metaverse</span>
            <h1>
              Join Millions Of The World In <br /> Our Fast Growing Social And{" "}
              <br />
              Defi Metaverse Platform
            </h1>
          </div>
          <div className="buttons">
            <button onClick={()=> navigate("auth/register")} className="colored">
              Get Started
            </button>
            <button>
              <img src="/play.png" alt="" />
              <span>Watch Our Tour</span>
            </button>
          </div>
        </div>
        <div className="bottom-hero">
          <div className="item">
            <img src="/icon1.png" alt="" />
            <span className="counting">40M+</span>
            <span className="text">people onboard Nailand</span>
          </div>
          <div className="item">
            <img src="/icon2.png" alt="" />
            <span className="counting">32M+</span>
            <span className="text">poeple post daily</span>
          </div>
          <div className="item">
            <img src="/icon3.png" alt="" />
            <span className="counting">38M+</span>
            <span className="text">people engage daily</span>
          </div>
          <div className="item">
            <img src="/icon4.png" alt="" />
            <span className="counting">894k+</span>
            <span className="text">participant token rewarded</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
