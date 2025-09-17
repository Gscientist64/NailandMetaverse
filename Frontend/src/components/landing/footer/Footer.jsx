import "./footer.scss";

const Footer = () => {
  return (
    <div className="footer">
      <div className="wrapper">
        <div className="left">
          <img src="/join.png" alt="" />
        </div>
        <div className="middle">
          <div className="m-left">
            <button>Learn more</button>
            <button>Contact us</button>
            <button>Questions</button>
          </div>
          <div className="m-right">
            <span>News Letter</span>
            <div className="input-container">
              <input type="text" placeholder="Email Address"/>
              <button>Subscribe</button>
            </div>
            <span className="copy">
              &copy; 2025. All Rights Reserved, a platform of Nailand
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
