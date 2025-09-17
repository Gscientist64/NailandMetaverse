import ChatWrapper from "../../../components/scanChat/chatWrapper/ChatWrapper";
import CommunityBar from "../../../components/scanChat/communityBar/CommunityBar";
import "./scanResults.scss";

const ScanResults = () => {
  return (
    <ChatWrapper>
      <div className="scan-results">
        <CommunityBar />
        <div className="sr-wrapper">
          <div className="content">
            <div className="rescan">
              <span className="discovered">
                25 communities discovered to connect with
              </span>
              <button>Scan again</button>
            </div>
            <div className="s-result top-left">
              <img className="s-image" src="/online1.png" alt="" />
              <div className="result-details">
                <span>Creative Design</span>
                <span className="count">24k members</span>
              </div>
            </div>
            <div className="s-result top-right">
              <img className="s-image" src="/online1.png" alt="" />
              <div className="result-details">
                <span>Finance Group</span>
                <span className="count">24k members</span>
              </div>
            </div>
            <div className="s-result middle">
              <img className="s-image" src="/online1.png" alt="" />
              <div className="result-details">
                <span>Nailand hob</span>
                <span className="count">26k members</span>
              </div>
            </div>
            <div className="s-result bottom-left">
              <img className="s-image" src="/online1.png" alt="" />
              <div className="result-details">
                <span>Web3 Space</span>
                <span className="count">24k members</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ChatWrapper>
  );
};

export default ScanResults;
